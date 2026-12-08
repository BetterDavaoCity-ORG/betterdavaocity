import PageHeader from '../ui/PageHeader';
import SheetBand from '../ui/SheetBand';
import RuledList from '../ui/RuledList';
import { useTranslation } from '../../hooks/useTranslation';
import {
  governmentCategories,
  hasGovernmentContent,
} from '../../data/yamlLoader';

interface GovernmentActivitySectionProps {
  title?: string;
  description?: string;
  /** 1 when this section is the page itself (the /government route). */
  headingLevel?: 1 | 2;
}

/**
 * Government sections as a ruled index, the same form as the service
 * topics. Sections without content yet are listed but not linked.
 */
export default function GovernmentActivitySection({
  title,
  description,
  headingLevel = 2,
}: GovernmentActivitySectionProps = {}) {
  const { t } = useTranslation();
  const heading = title || t('governmentActivity.title');
  const lead = description || t('governmentActivity.description');
  const categories = governmentCategories.categories;
  const available = categories.filter(c => hasGovernmentContent(c.slug)).length;

  const items = categories.map(category => {
    const ready = hasGovernmentContent(category.slug);
    return {
      key: category.slug,
      title: category.category,
      description: category.description,
      // Like unwritten service guides: listed, not linked, so nobody lands
      // on an empty page.
      href: ready ? `/government/${category.slug}` : undefined,
      status: 'Being written',
    };
  });

  return (
    <section
      id="government"
      aria-labelledby="government-title"
      className="site-container py-6 md:py-10"
    >
      {headingLevel === 1 ? (
        <>
          <PageHeader
            breadcrumbs={[
              { label: 'Home', href: '/' },
              { label: 'Government' },
            ]}
            title={<span id="government-title">{heading}</span>}
            lead={lead}
          />
          <SheetBand
            title="Sections"
            slug={`${available} of ${categories.length} available`}
          />
          <RuledList items={items} columns={2} headingLevel="h3" />
        </>
      ) : (
        <>
          <SheetBand
            id="government-title"
            title={heading}
            slug={`${available} of ${categories.length} available`}
          />
          <RuledList items={items} columns={2} headingLevel="h3" />
        </>
      )}
    </section>
  );
}
