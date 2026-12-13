// Type definitions for the services data
export interface Subcategory {
  name: string;
  slug: string;
  description?: string;
}

export interface Category {
  category: string;
  slug: string;
  description: string;
  icon: string;
  subcategories?: Subcategory[]; // Keep for backward compatibility
}

export interface CategoryData {
  categories: Category[];
  description: string;
}

export interface CategoryIndexData {
  title?: string;
  description?: string;
  layout?: 'grid' | 'list';
  pages: Subcategory[];
}

// YAML files arrive already parsed (yamlAsData in vite.config.ts)
import servicesYamlContent from './services.yaml';
import governmentActivitiesYamlContent from './government.yaml';
import tasksYamlContent from './tasks.yaml';
import glanceYamlContent from './glance.yaml';
import updatesYamlContent from './updates.yaml';

export interface GlanceFigure {
  value: string;
  unit?: string;
  label: string;
  note?: string;
  verified: boolean;
}

export interface GlanceData {
  sources: { label: string; url: string }[];
  figures: GlanceFigure[];
}

export const glance = glanceYamlContent as GlanceData;

export interface SiteUpdate {
  date: string;
  type: 'new' | 'updated';
  title: string;
  detail?: string;
  href?: string;
}

/** Newest first, as many as asked for. */
export function getLatestUpdates(limit = 5): SiteUpdate[] {
  const data = updatesYamlContent as { updates: SiteUpdate[] };
  return [...(data.updates ?? [])]
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, limit);
}

// Import all category index files statically
import healthServicesIndex from '../../content/services/health-services/index.yaml';
import educationIndex from '../../content/services/education/index.yaml';
import businessIndex from '../../content/services/business/index.yaml';
import socialWelfareIndex from '../../content/services/social-welfare/index.yaml';
import agricultureFisheriesIndex from '../../content/services/agriculture-fisheries/index.yaml';
import infrastructurePublicWorksIndex from '../../content/services/infrastructure-public-works/index.yaml';
import garbageWasteDisposalIndex from '../../content/services/garbage-waste-disposal/index.yaml';
import environmentIndex from '../../content/services/environment/index.yaml';
import disasterPreparednessIndex from '../../content/services/disaster-preparedness/index.yaml';
import housingLandUseIndex from '../../content/services/housing-land-use/index.yaml';
import governmentDepartmentsIndex from '../../content/government/departments/index.yaml';

// Category slugs to their parsed index files
const categoryIndexMap: Record<string, unknown> = {
  'health-services': healthServicesIndex,
  education: educationIndex,
  business: businessIndex,
  'social-welfare': socialWelfareIndex,
  'agriculture-fisheries': agricultureFisheriesIndex,
  'infrastructure-public-works': infrastructurePublicWorksIndex,
  'garbage-waste-disposal': garbageWasteDisposalIndex,
  environment: environmentIndex,
  'disaster-preparedness': disasterPreparednessIndex,
  'housing-land-use': housingLandUseIndex,
  departments: governmentDepartmentsIndex,
};

// Parse the YAML content
export const serviceCategories: CategoryData =
  servicesYamlContent as CategoryData;

export const governmentCategories: CategoryData =
  governmentActivitiesYamlContent as CategoryData;

// Which service guides exist as Markdown. Globbing without loading keeps the
// files out of the bundle; we only need the paths.
const serviceGuidePaths = Object.keys(
  import.meta.glob('../../content/services/*/*.md')
);
const serviceGuides = new Set(
  serviceGuidePaths.map(path => {
    const [category, file] = path.split('/').slice(-2);
    return `${category}/${file.replace(/\.md$/, '')}`;
  })
);

// Government sections with at least one written Markdown page.
const governmentSectionsWithContent = new Set(
  Object.keys(import.meta.glob('../../content/government/*/*.md')).map(
    path => path.split('/').slice(-2)[0]
  )
);

/** True when this government section has any written page yet. */
export function hasGovernmentContent(categorySlug: string) {
  return governmentSectionsWithContent.has(categorySlug);
}

/** True when a written guide exists for this service page. */
export function hasServiceGuide(categorySlug: string, pageSlug: string) {
  return serviceGuides.has(`${categorySlug}/${pageSlug}`);
}

export interface ServicePage extends Subcategory {
  categorySlug: string;
  categoryName: string;
  hasGuide: boolean;
}

/** Every service page listed in the category index files, in YAML order. */
export function getAllServicePages(): ServicePage[] {
  const pages: ServicePage[] = [];
  for (const category of serviceCategories.categories) {
    const index = categoryIndexMap[category.slug] as
      | CategoryIndexData
      | undefined;
    if (!index) continue;
    for (const page of index.pages ?? []) {
      pages.push({
        ...page,
        categorySlug: category.slug,
        categoryName: category.category,
        hasGuide: hasServiceGuide(category.slug, page.slug),
      });
    }
  }
  return pages;
}

export interface TaskVerb {
  id: string;
  label: string;
  tasks: {
    label: string;
    href: string;
    categorySlug: string;
    categoryName: string;
    description?: string;
  }[];
}

interface TasksYaml {
  verbs: {
    id: string;
    label: string;
    tasks: { category: string; slug: string; label?: string }[];
  }[];
}

/** Home hub verbs, keeping only tasks whose guide has been written. */
export function getTaskVerbs(): TaskVerb[] {
  const data = tasksYamlContent as TasksYaml;
  const pages = getAllServicePages();
  return data.verbs
    .map(verb => ({
      id: verb.id,
      label: verb.label,
      tasks: verb.tasks.flatMap(task => {
        const page = pages.find(
          p => p.categorySlug === task.category && p.slug === task.slug
        );
        if (!page?.hasGuide) return [];
        return [
          {
            label: task.label ?? page.name,
            href: `/services/${task.category}/${task.slug}`,
            categorySlug: task.category,
            categoryName: page.categoryName,
            description: page.description,
          },
        ];
      }),
    }))
    .filter(verb => verb.tasks.length > 0);
}

export interface CategoryIndex {
  title?: string;
  description?: string;
  layout: 'grid' | 'list';
  pages: Subcategory[];
}

// Function to load category index data
export async function loadCategoryIndex(
  categorySlug: string
): Promise<CategoryIndex> {
  const yamlContent = categoryIndexMap[categorySlug];
  if (!yamlContent) {
    return { layout: 'list', pages: [] };
  }
  try {
    const indexData: CategoryIndexData = yamlContent as CategoryIndexData;
    return {
      title: indexData.title,
      description: indexData.description,
      layout: indexData.layout ?? 'list',
      pages: indexData.pages || [],
    };
  } catch (parseError) {
    console.warn(
      `Failed to parse YAML content for category ${categorySlug}:`,
      parseError
    );
    return { layout: 'list', pages: [] };
  }
}

// Function to get subcategories for a category (with caching)
const categoryCache = new Map<string, CategoryIndex>();

export async function getCategorySubcategories(
  categorySlug: string
): Promise<CategoryIndex> {
  if (categoryCache.has(categorySlug)) {
    return categoryCache.get(categorySlug)!;
  }

  const result = await loadCategoryIndex(categorySlug);
  categoryCache.set(categorySlug, result);
  return result;
}

// ---------------------------------------------------------------------------
// Departments and offices (content/government/departments/index.yaml)

/** One phone line: what to show, what to dial, and any local. */
export interface PhoneLine {
  display: string;
  /** E.164 number for the tel: link, e.g. +63822411000. */
  tel: string;
  note?: string;
}

/** Office groups in page order, most-used first. */
export const OFFICE_GROUPS = [
  { id: 'permits', heading: 'Permits, payments and records' },
  { id: 'health-social', heading: 'Health, social services and housing' },
  { id: 'safety', heading: 'Safety, traffic and disasters' },
  { id: 'public-works', heading: 'Roads, drainage and public works' },
  { id: 'livelihood', heading: 'Farming, business, jobs and tourism' },
  { id: 'community', heading: 'Culture, education and communities' },
  { id: 'leadership', heading: 'Mayor, Vice Mayor and Council' },
  { id: 'admin', heading: 'City administration' },
] as const;

export type OfficeGroupId = (typeof OFFICE_GROUPS)[number]['id'];

export interface OfficeEntry extends Subcategory {
  acronym?: string;
  aliases?: string[];
  group: OfficeGroupId;
  /** Service-category slug; sets the row's thread colour. */
  topic?: string;
  descriptionVerified?: boolean;
  officePage?: string;
  heads?: { name: string; position: string }[];
  /** The Directory's phone text, verbatim. */
  contact?: string;
  phones?: PhoneLine[];
  /**
   * Shown to residents under the phone lines while a number is in doubt,
   * e.g. when the office's own City page gives a different one. Remove it
   * once the office confirms (see docs/data-sources.md).
   */
  phoneCaveat?: string;
  /** Sends the row somewhere other than an office page. */
  link?: string;
  hidden?: boolean;
}

export interface OfficeDirectory {
  title?: string;
  description?: string;
  /** ISO date the data was last checked against the sources. */
  asOf?: string;
  sources: { label: string; url: string }[];
  pages: OfficeEntry[];
}

// Office pages that have been written, by slug. departments.md is the
// listing's own intro, not an office.
const officePages = new Set(
  Object.keys(import.meta.glob('../../content/government/departments/*.md'))
    .map(path => path.split('/').pop()!.replace(/\.md$/, ''))
    .filter(slug => slug !== 'departments')
);

let officeDirectory: OfficeDirectory | undefined;

/** Drops rows marked `hidden: true`; they stay in the YAML but are not listed. */
export function visibleOffices(pages: OfficeEntry[]): OfficeEntry[] {
  return pages.filter(page => !page.hidden);
}

/** The office directory, with hidden rows dropped. */
export function getOffices(): OfficeDirectory {
  if (!officeDirectory) {
    const data = governmentDepartmentsIndex as OfficeDirectory;
    if (import.meta.env.DEV) {
      const known = new Set<string>(OFFICE_GROUPS.map(group => group.id));
      for (const page of data.pages ?? []) {
        if (!known.has(page.group)) {
          console.warn(
            `index.yaml: office "${page.slug}" has unknown group "${page.group}"; it is listed under "Other offices".`
          );
        }
      }
    }
    officeDirectory = {
      ...data,
      sources: data.sources ?? [],
      pages: visibleOffices(data.pages ?? []),
    };
  }
  return officeDirectory;
}

/** True when this office has its own written page. */
export function hasOfficePage(slug: string): boolean {
  return officePages.has(slug);
}

/** One office by slug, or undefined if it is not in the directory. */
export function getOffice(slug: string): OfficeEntry | undefined {
  return getOffices().pages.find(page => page.slug === slug);
}

/** Where an office row leads, or undefined while its page is unwritten. */
export function officeHref(office: OfficeEntry): string | undefined {
  if (office.link) return office.link;
  return hasOfficePage(office.slug)
    ? `/government/departments/${office.slug}`
    : undefined;
}

/**
 * Where a search result for an office leads: its own page if written,
 * otherwise the directory filtered to it (which still shows its phone numbers).
 */
export function officeSearchHref(office: OfficeEntry): string {
  return (
    officeHref(office) ??
    `/government/departments?q=${encodeURIComponent(office.name)}`
  );
}

/**
 * Description shown on resident-facing lists. Waits for a verified source
 * whenever descriptionVerified is explicitly false.
 */
export function officeListDescription(office: OfficeEntry): string | undefined {
  return office.descriptionVerified === false ? undefined : office.description;
}

/** Lower-case and strip accents, so "espana" finds "España". */
export function normalizeForSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

/** Every name an office can be searched by. */
export function officeSearchText(office: OfficeEntry): string {
  return normalizeForSearch(
    [
      office.name,
      office.acronym ?? '',
      ...(office.aliases ?? []),
      office.description ?? '',
    ].join(' ')
  );
}

/** Returns true if a slug has a registered index in categoryIndexMap */
export function isNestedCategory(slug: string): boolean {
  return slug in categoryIndexMap;
}
