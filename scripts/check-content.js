// Content checks that run before every build (`npm run check:content`).
// Each catches a mistake that the type checker cannot see but that breaks a
// page or sends residents to the wrong place. Every error says how to fix it.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const root = fileURLToPath(new URL('..', import.meta.url));
const errors = [];
const read = path => readFileSync(join(root, path), 'utf8');
const readYaml = path => yaml.load(read(path));
const readJson = path => JSON.parse(read(path));
const files = (dir, ext) =>
  existsSync(join(root, dir))
    ? readdirSync(join(root, dir)).filter(f => f.endsWith(ext))
    : [];
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// 1. Every hotline's tel: link must dial exactly the digits shown on screen.
//    A dropped digit in `tel` is invisible on the page but breaks tap-to-call.
const hotlines = read('src/data/hotlines.ts');
const pairs = [
  ...hotlines.matchAll(/number:\s*'([^']+)',\s*tel:\s*'([^']+)'/g),
];
// Every `tel:` must be in a pair the pattern can read; otherwise an entry
// written in another shape (double quotes, `tel` first) is never checked.
const telCount = [...hotlines.matchAll(/\btel:\s*['"`]/g)].length;
if (pairs.length === 0 || pairs.length !== telCount) {
  errors.push(
    `hotlines.ts: checked ${pairs.length} of ${telCount} tel entries. Write ` +
      "each as { number: '...', tel: '...' } (single quotes, number first) " +
      'so this check can read it.'
  );
}
for (const [, number, tel] of pairs) {
  if (number.replace(/\D/g, '') !== tel) {
    errors.push(`hotlines.ts: "${number}" has tel "${tel}"`);
  }
}

// 2. No service guide may still be an upstream starter-kit page. The kit's
//    sample LGU is Lapu-Lapu City; such files count as "written" guides and
//    get promoted on the home hub. Match the city only: Davao has its own
//    Barangay Lapu-Lapu and Lapu-Lapu Street, which are real addresses.
const TEMPLATE_LGU = /Lapu-?Lapu\s+City/i;
const servicesDir = join(root, 'content/services');
for (const category of readdirSync(servicesDir, { withFileTypes: true })) {
  if (!category.isDirectory()) continue;
  const dir = join(servicesDir, category.name);
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.md')) continue;
    if (TEMPLATE_LGU.test(readFileSync(join(dir, file), 'utf8'))) {
      errors.push(
        `content/services/${category.name}/${file}: starter-kit template ` +
          "content (mentions Lapu-Lapu City, the kit's sample LGU). Rewrite " +
          'it for Davao from a verified source, or delete the file so the ' +
          'page shows "Guide being written". Davao places named Lapu-Lapu ' +
          '(the barangay, the street) are fine.'
      );
    }
  }
}

// 3. Every service category is wired up in all four places (see
//    "Adding a service category" in CONTRIBUTING.md).
const serviceCategories = readYaml('src/data/services.yaml').categories ?? [];
const loader = read('src/data/yamlLoader.ts');
const mapBody = loader.match(/categoryIndexMap[^{]*\{([\s\S]*?)\n\};/)?.[1];
const mapKeys = new Set(
  [...(mapBody ?? '').matchAll(/^\s*'?([a-z0-9-]+)'?\s*:/gm)].map(m => m[1])
);
const threadKeys = new Set(
  [
    ...(
      read('src/lib/threads.ts').match(/THREADS[^{]*\{([\s\S]*?)\n\};/)?.[1] ??
      ''
    ).matchAll(/^\s*'?([a-z0-9-]+)'?\s*:/gm),
  ].map(m => m[1])
);
if (!mapBody) {
  errors.push('yamlLoader.ts: categoryIndexMap not found; update this check.');
}

// Every listed service page, as "category/slug".
const servicePages = new Set();
const serviceSlugs = new Set();
for (const { slug } of serviceCategories) {
  serviceSlugs.add(slug);
  const index = `content/services/${slug}/index.yaml`;
  if (!KEBAB.test(slug)) {
    errors.push(`services.yaml: slug "${slug}" must be lowercase-kebab-case.`);
  }
  if (!mapKeys.has(slug)) {
    errors.push(
      `services.yaml: category "${slug}" is missing from categoryIndexMap in ` +
        `src/data/yamlLoader.ts. Import ${index} and add it to the map.`
    );
  }
  if (!threadKeys.has(slug)) {
    errors.push(
      `services.yaml: category "${slug}" has no thread colour. Add an entry ` +
        'to THREADS in src/lib/threads.ts (one colour per category).'
    );
  }
  if (!existsSync(join(root, index))) {
    errors.push(
      `services.yaml: category "${slug}" has no ${index}. Create it with a ` +
        '`pages:` list (name, slug, description).'
    );
    continue;
  }
  const pages = readYaml(index)?.pages ?? [];
  const seen = new Set();
  for (const page of pages) {
    if (!page?.slug || !KEBAB.test(page.slug)) {
      errors.push(
        `${index}: page "${page?.name}" needs a lowercase-kebab-case slug.`
      );
      continue;
    }
    if (seen.has(page.slug)) {
      errors.push(`${index}: slug "${page.slug}" is listed twice.`);
    }
    seen.add(page.slug);
    servicePages.add(`${slug}/${page.slug}`);
  }
  for (const file of files(`content/services/${slug}`, '.md')) {
    const pageSlug = file.replace(/\.md$/, '');
    if (!seen.has(pageSlug)) {
      errors.push(
        `content/services/${slug}/${file}: not listed in ${index}, so no ` +
          'page links to it. Add it to `pages:` or rename it to match a slug.'
      );
    }
  }
}
for (const dir of readdirSync(servicesDir, { withFileTypes: true })) {
  if (dir.isDirectory() && !serviceSlugs.has(dir.name)) {
    errors.push(
      `content/services/${dir.name}/: not a category in src/data/services.yaml.` +
        ' Add the category there or move the folder.'
    );
  }
}
const hasGuide = (category, slug) =>
  existsSync(join(root, `content/services/${category}/${slug}.md`));

// 4. Home hub tasks point at written guides. A broken one is dropped
//    silently, so a typo would just hide the task.
for (const verb of readYaml('src/data/tasks.yaml').verbs ?? []) {
  for (const task of verb.tasks ?? []) {
    const ref = `${task.category}/${task.slug}`;
    if (!servicePages.has(ref)) {
      errors.push(
        `src/data/tasks.yaml (${verb.id}): "${ref}" is not a page in ` +
          `content/services/${task.category}/index.yaml. Fix the slug.`
      );
    } else if (!hasGuide(task.category, task.slug)) {
      errors.push(
        `src/data/tasks.yaml (${verb.id}): "${ref}" has no Markdown guide ` +
          'yet, so the task is hidden. Remove it until the guide is written.'
      );
    }
  }
}

// 5. Departments directory: known groups and topics, unique slugs, and every
//    office page has a visible directory entry.
const groupsBody = loader.match(/OFFICE_GROUPS = \[([\s\S]*?)\] as const/)?.[1];
const groups = new Set(
  [...(groupsBody ?? '').matchAll(/id:\s*'([^']+)'/g)].map(m => m[1])
);
const DEPT = 'content/government/departments';
const offices = readYaml(`${DEPT}/index.yaml`)?.pages ?? [];
const officeSlugs = new Map();
for (const office of offices) {
  const where = `${DEPT}/index.yaml: office "${office.slug}"`;
  if (!office.slug || !KEBAB.test(office.slug)) {
    errors.push(`${where} needs a lowercase-kebab-case slug.`);
  }
  if (officeSlugs.has(office.slug)) {
    errors.push(`${where} is listed twice.`);
  }
  officeSlugs.set(office.slug, office);
  if (!groups.has(office.group)) {
    errors.push(
      `${where} has unknown group "${office.group}". Use one of: ` +
        `${[...groups].join(', ')} (OFFICE_GROUPS in src/data/yamlLoader.ts).`
    );
  }
  if (office.topic && !serviceSlugs.has(office.topic)) {
    errors.push(
      `${where} has topic "${office.topic}", which is not a category slug ` +
        'in src/data/services.yaml.'
    );
  }
}
for (const file of files(DEPT, '.md')) {
  const slug = file.replace(/\.md$/, '');
  if (slug === 'departments') continue; // the listing's own intro
  const office = officeSlugs.get(slug);
  if (!office || office.hidden) {
    errors.push(
      `${DEPT}/${file}: no visible office "${slug}" in index.yaml, so the ` +
        'page shows "We couldn\'t find this office". Add or unhide the entry.'
    );
  }
}
for (const file of files(DEPT, '.json')) {
  const data = readJson(`${DEPT}/${file}`);
  if (data.summary?.facts !== undefined && !Array.isArray(data.summary.facts)) {
    errors.push(`${DEPT}/${file}: summary.facts must be an array.`);
  }
  for (const ref of data.services ?? []) {
    const key = `${ref?.category}/${ref?.slug}`;
    if (!servicePages.has(key) || !hasGuide(ref.category, ref.slug)) {
      errors.push(
        `${DEPT}/${file}: services entry "${key}" is not a written guide, so ` +
          'the office page leaves it out. Fix the slug or remove the entry.'
      );
    }
  }
}

// 6. Phone lines ({ display, tel }) dial what they show: tel is E.164
//    (+63...) and matches the displayed digits with the leading 0.
function checkPhones(value, where) {
  if (Array.isArray(value)) {
    value.forEach(item => checkPhones(item, where));
  } else if (value && typeof value === 'object') {
    if (typeof value.display === 'string' && typeof value.tel === 'string') {
      const shown = value.display.replace(/\D/g, '');
      const dialled = value.tel.startsWith('+63')
        ? '0' + value.tel.slice(3)
        : null;
      if (!/^\+63\d+$/.test(value.tel) || shown !== dialled) {
        errors.push(
          `${where}: "${value.display}" has tel "${value.tel}". Use E.164: ` +
            '+63 followed by the displayed number without its leading 0.'
        );
      }
    }
    Object.values(value).forEach(item => checkPhones(item, where));
  }
}
checkPhones(offices, `${DEPT}/index.yaml`);
for (const file of files(DEPT, '.json')) {
  checkPhones(readJson(`${DEPT}/${file}`), `${DEPT}/${file}`);
}
checkPhones(
  readJson('content/government/officials/officials.json'),
  'content/government/officials/officials.json'
);

// 7. Every {TOKEN} in Markdown resolves, from the companion JSON or a
//    VITE_ variable in env.example. An unresolved token ships as "{TOKEN}".
const envKeys = new Set(
  [...read('env.example').matchAll(/^VITE_([A-Z0-9_]+)=/gm)].map(m => m[1])
);
for (const tree of ['services', 'government']) {
  for (const dir of readdirSync(join(root, 'content', tree), {
    withFileTypes: true,
  })) {
    if (!dir.isDirectory()) continue;
    const base = `content/${tree}/${dir.name}`;
    for (const file of files(base, '.md')) {
      const json = `${base}/${file.replace(/\.md$/, '.json')}`;
      const data = existsSync(join(root, json)) ? readJson(json) : {};
      for (const [token, key] of read(`${base}/${file}`).matchAll(
        /\{([A-Z0-9_]+)\}/g
      )) {
        if (!(key in data) && !envKeys.has(key)) {
          errors.push(
            `${base}/${file}: ${token} has no value. Add "${key}" to ${json} ` +
              `or VITE_${key} to env.example.`
          );
        }
      }
    }
  }
}

if (errors.length) {
  console.error(`Content check failed (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `Content check passed: ${pairs.length} hotlines, ` +
    `${serviceCategories.length} categories, ${servicePages.size} service ` +
    `pages, ${offices.length} offices.`
);
