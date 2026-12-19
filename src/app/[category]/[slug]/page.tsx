import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Markdown from 'react-markdown';
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, ChevronRight, Gift, MapPin, ShieldAlert } from 'lucide-react';
import { getOpportunities, getOpportunity, selectFeatured } from '@/lib/content';
import { applicationStatus, formatDeadline, getCategory, parseCalendarDate } from '@/lib/categories';
import { OpportunityCard } from '@/components/opportunity-card';
import { SaveButton } from '@/components/providers';
import { ShareButton } from '@/components/detail-actions';
import { ApplicationPlan } from '@/components/application-plan';
import { DeadlineReminder } from '@/components/deadline-reminder';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ category: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, category } = await params;
  const item = await getOpportunity(slug);
  if (!item) return { title: 'Opportunity not found' };
  return {
    title: item.displayTitle,
    description: item.excerpt,
    openGraph: {
      title: `${item.title} | Future Finder`,
      description: item.excerpt,
      type: 'article',
      url: `/${category}/${slug}`,
      images: [{ url: item.image, width: 1200, height: 675, alt: item.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: item.displayTitle,
      description: item.excerpt,
      images: [item.image],
    },
  };
}

export default async function OpportunityPage({ params }: Props) {
  const { category: categorySlug, slug } = await params;
  const item = await getOpportunity(slug);
  if (!item || item.category !== categorySlug) notFound();
  const category = getCategory(item.category)!;
  const status = item.isMatchPreview
    ? { state: 'upcoming', label: 'Match & Scholarships Guide' }
    : applicationStatus(item);
  const closed = status.state === 'closed';
  const canRemind = !closed && !item.isMatchPreview && Boolean(parseCalendarDate(item.deadline));
  const related = selectFeatured(await getOpportunities(item.category), item.category, 6)
    .filter(relatedItem => relatedItem.slug !== item.slug)
    .slice(0, 3);

  return (
    <>
      <section className="page-hero detail-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight />
            <Link href={`/${category.slug}`}>{category.label}</Link>
            <ChevronRight />
            <span aria-current="page">{item.displayTitle}</span>
          </nav>
          <div className="detail-badges">
            <span className={category.color}>{category.label}</span>
            <span className="type-tag">{item.kind}</span>
          </div>
          <h1>{item.title}</h1>
          <div className="detail-subtitle">
            <span><BriefcaseBusiness size={15} />{item.organization}</span>
            <span><MapPin size={15} />{item.location}</span>
            <span><CalendarDays size={15} />Published {formatDeadline(item.date)}</span>
          </div>
        </div>
      </section>

      <div className="container detail-layout">
        <article className="article-content">
          <figure className="article-cover-figure">
            <img
              src={item.image}
              alt={item.imageAlt}
              width={1200}
              height={675}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
          <p className="article-lead">{item.excerpt}</p>
          <Markdown
            components={{
              a: ({ href, children }) => (
                <a
                  href={href}
                  target={href?.startsWith('http') ? '_blank' : undefined}
                  rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {children}
                </a>
              ),
            }}
          >
            {item.content}
          </Markdown>
          {item.tags.length > 0 && (
            <div className="detail-tags">
              {item.tags.map((tag, index) => (
                <Link href={`/opportunities?q=${encodeURIComponent(tag)}`} key={`${tag}-${index}`}>
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </article>

        <aside className={`detail-aside${item.applyUrl ? ' has-plan' : ''}`}>
          <div className="application-panel">
            <h2>{item.isMatchPreview ? 'Guide overview' : 'Your next step'}</h2>
            <span className={`application-status ${status.state}`}>
              <span />
              {status.label}
            </span>
            <dl>
              <div>
                <dt><CalendarDays size={13} />{item.isMatchPreview ? 'Match / publish date' : 'Application deadline'}</dt>
                <dd>{item.isMatchPreview ? formatDeadline(item.date) : formatDeadline(item.deadline)}</dd>
              </div>
              <div>
                <dt><MapPin size={13} />Location / Venue</dt>
                <dd>{item.location}</dd>
              </div>
              <div>
                <dt><Gift size={13} />What’s included</dt>
                <dd>{item.benefit}</dd>
              </div>
              <div>
                <dt><BriefcaseBusiness size={13} />Category</dt>
                <dd>{item.kind}</dd>
              </div>
            </dl>

            {item.applyUrl ? (
              <a href={item.applyUrl} target="_blank" rel="noopener noreferrer" className="button button-red apply-button">
                {closed ? 'Visit official provider' : 'Apply on official website'}
                <ArrowUpRight size={17} />
              </a>
            ) : (
              <Link href="/scholarships" className="button button-red apply-button">
                Browse open scholarships
                <ArrowUpRight size={17} />
              </Link>
            )}

            <SaveButton slug={item.slug} full />
            {canRemind && <DeadlineReminder slug={item.slug} />}
            <ShareButton title={item.title} />
          </div>

          {item.applyUrl && <ApplicationPlan slug={item.slug} closed={closed} />}

          <div className="listing-notice">
            <ShieldAlert size={17} />
            <p>
              Always verify deadlines, eligibility, and official URLs directly with the provider. Never pay anyone to guarantee a job or scholarship.{' '}
              <Link href={`/contact?subject=${encodeURIComponent(`Report a listing: ${item.displayTitle}`)}`}>
                Report an issue
              </Link>.
            </p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="related-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">KEEP EXPLORING</span>
                <h2>More in {category.label.toLowerCase()}<span className="heading-dot">.</span></h2>
              </div>
              <Link className="button button-outline section-link" href={`/${item.category}`}>
                Browse all <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="card-grid">
              {related.map(opportunity => (
                <OpportunityCard key={opportunity.slug} opportunity={opportunity} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
