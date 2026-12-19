import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Bookmark, BriefcaseBusiness, Compass, Globe2, GraduationCap, Lightbulb, Sprout } from 'lucide-react';
import { categories, getCategory } from '@/lib/categories';
import { getOpportunities } from '@/lib/content';
import { PageHeading } from '@/components/page-heading';
import { OpportunityBrowser, SavedBrowser } from '@/components/opportunity-browser';
import { InfoPage, infoPageTitles } from '@/components/info-pages';
import { Newsletter } from '@/components/newsletter';
import { GrowthCoursesCatalog } from '@/components/growth-courses';

type PageProps = { params: Promise<{ category: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  const title = cat?.label || (Object.hasOwn(infoPageTitles, category) ? infoPageTitles[category] : undefined) || (category === 'saved' ? 'Saved shortlist' : 'Explore all opportunities');
  const description = cat?.description || 'Browse verified jobs, scholarships, international study programmes, and World Cup 2026 country guides for African youth.';
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Future Finder`,
      description,
      type: 'website',
    },
  };
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { category: slug } = await params;
  const query = await searchParams;
  const text = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] || '' : value || '');

  if (Object.hasOwn(infoPageTitles, slug)) return <InfoPage kind={slug} subject={text(query.subject)} />;

  if (slug === 'saved') {
    const items = await getOpportunities();
    return (
      <>
        <PageHeading
          title="Your saved shortlist"
          label="Saved shortlist"
          eyebrow="PRIVATE TO THIS BROWSER"
          description="Your bookmarked opportunities and private application checklists—stored locally on your device with zero account required."
          icon={<Bookmark />}
        />
        <section className="browse-section">
          <div className="container">
            <SavedBrowser items={items} />
          </div>
        </section>
      </>
    );
  }

  const category = getCategory(slug);
  if (!category && slug !== 'opportunities') notFound();
  const items = await getOpportunities(category?.slug);
  const icons = [BriefcaseBusiness, GraduationCap, Globe2, Lightbulb, Sprout];
  const Icon = category ? icons[categories.findIndex(item => item.slug === category.slug)] : Compass;
  const initialCategory = category?.slug || (getCategory(text(query.category)) ? text(query.category) : '');

  return (
    <>
      <PageHeading
        title={category?.label || 'Explore all 154 opportunities'}
        label={category?.label || 'All opportunities'}
        description={category?.description || 'Filter across jobs, scholarships, study abroad programmes, startup grants, and World Cup 2026 country study guides.'}
        eyebrow={category ? 'VERIFIED PATHWAYS' : 'COMPLETE OPPORTUNITY DIRECTORY'}
        icon={<Icon />}
        color={category?.color || 'blue'}
      />
      {slug === 'growth-mindset' && <GrowthCoursesCatalog />}
      <section className="browse-section" id={slug === 'growth-mindset' ? 'growth-articles' : undefined}>
        <div className="container">
          {slug === 'growth-mindset' && (
            <div className="section-heading" style={{ marginBottom: 22 }}>
              <div>
                <span className="eyebrow">FELLOWSHIPS, CHALLENGES & ESSAY GUIDES</span>
                <h2>Growth Mindset Programmes & Guides<span className="heading-dot">.</span></h2>
                <p>Explore leadership residencies, AI competitions, mentorship programmes, and step-by-step application guides.</p>
              </div>
            </div>
          )}
          <OpportunityBrowser
            key={JSON.stringify([slug, text(query.q), initialCategory, text(query.closing)])}
            items={items}
            initialQuery={text(query.q)}
            initialCategory={initialCategory}
            initialClosingSoon={text(query.closing) === '14'}
          />
        </div>
      </section>
      <Newsletter />
    </>
  );
}
