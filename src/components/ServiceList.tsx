import type { ServicePage } from '../data/yamlLoader';
import { threadClass } from '../lib/threads';
import RuledList, { type RuledItem } from './ui/RuledList';

/**
 * Services as ruled rows. A service whose guide is not written yet is listed
 * but not linked, so nobody lands on an empty page.
 */
export default function ServiceList({
  pages,
  showCategory = false,
}: {
  pages: ServicePage[];
  showCategory?: boolean;
}) {
  const items: RuledItem[] = pages.map(page => ({
    key: `${page.categorySlug}/${page.slug}`,
    title: page.name,
    description: page.description,
    href: page.hasGuide
      ? `/services/${page.categorySlug}/${page.slug}`
      : undefined,
    // Swatches tell topics apart, so they only appear when topics are mixed.
    swatch: showCategory
      ? page.hasGuide
        ? threadClass(page.categorySlug)
        : 'bg-navy-200'
      : undefined,
    slug: showCategory ? page.categoryName : undefined,
    status: 'Guide being written',
  }));
  return <RuledList items={items} />;
}
