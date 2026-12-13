import { describe, expect, it } from 'vitest';
import {
  getAllServicePages,
  getOffices,
  getTaskVerbs,
  normalizeForSearch,
  officeHref,
  officeSearchText,
  type OfficeEntry,
  visibleOffices,
} from './yamlLoader';

const office = (fields: Partial<OfficeEntry>): OfficeEntry => ({
  name: 'Test Office',
  slug: 'test-office',
  group: 'admin',
  ...fields,
});

describe('search text', () => {
  it('ignores case and accents', () => {
    expect(normalizeForSearch('Calle España')).toBe('calle espana');
  });

  it('matches an office by name, acronym, alias and description', () => {
    const text = officeSearchText(
      office({
        name: 'Business Bureau',
        acronym: 'BB',
        aliases: ['Permits & Licenses Division'],
        description: "Issues Mayor's Permits.",
      })
    );
    for (const needle of [
      'business bureau',
      'bb',
      'permits & licenses',
      "mayor's",
    ]) {
      expect(text).toContain(needle);
    }
  });
});

describe('officeHref', () => {
  it('prefers an explicit link', () => {
    expect(officeHref(office({ link: '/hotlines' }))).toBe('/hotlines');
  });

  it('links to a written office page, and nowhere otherwise', () => {
    expect(officeHref(office({ slug: 'city-health-office' }))).toBe(
      '/government/departments/city-health-office'
    );
    expect(officeHref(office({ slug: 'no-such-office' }))).toBeUndefined();
  });
});

describe('content data', () => {
  it('lists service pages with their category', () => {
    const pages = getAllServicePages();
    expect(pages.length).toBeGreaterThan(0);
    for (const page of pages) {
      expect(page.categorySlug).toBeTruthy();
      expect(page.categoryName).toBeTruthy();
    }
  });

  // With real data every task has a guide (check:content enforces it), so
  // this checks the hub's links, not the runtime filter for missing guides.
  it('links every home hub task to a written guide', () => {
    const written = new Set(
      getAllServicePages()
        .filter(page => page.hasGuide)
        .map(page => `/services/${page.categorySlug}/${page.slug}`)
    );
    const verbs = getTaskVerbs();
    expect(verbs.length).toBeGreaterThan(0);
    for (const verb of verbs) {
      expect(verb.tasks.length).toBeGreaterThan(0);
      for (const task of verb.tasks) expect(written).toContain(task.href);
    }
  });

  it('drops hidden offices from the directory', () => {
    const shown = office({ slug: 'shown' });
    const hidden = office({ slug: 'hidden', hidden: true });
    expect(visibleOffices([shown, hidden, office({ hidden: false })])).toEqual([
      shown,
      office({ hidden: false }),
    ]);
    expect(getOffices().pages.some(page => page.hidden)).toBe(false);
  });
});
