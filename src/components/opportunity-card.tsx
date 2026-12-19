import Link from 'next/link';
import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import { applicationStatus, formatDeadline, getCategory, shortLocation } from '@/lib/categories';
import type { Opportunity } from '@/lib/types';
import { SaveButton } from './providers';
import { ApplicationProgressBadge } from './application-plan';

export function OpportunityCard({
  opportunity,
  showPlan = false,
}: {
  opportunity: Opportunity;
  photo?: boolean;
  showPlan?: boolean;
}) {
  const item = opportunity;
  const category = getCategory(item.category);
  const status = item.isMatchPreview
    ? { state: 'upcoming', label: 'Match & Scholarships Guide' }
    : applicationStatus(item);
  const closed = status.state === 'closed';
  const href = `/${item.category}/${item.slug}`;

  return (
    <article className={`opportunity-card photo-card${closed ? ' closed-card' : ''}${item.isMatchPreview ? ' match-card' : ''}`}>
      <div className="card-photo">
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            decoding="async"
            width={640}
            height={360}
          />
        </Link>
        <span className={`photo-tag ${category?.color || 'blue'}`}>
          {item.kind}
        </span>
        <SaveButton slug={item.slug} />
      </div>

      <div className="card-content">
        <div className="photo-card-organization">{item.organization}</div>
        <h3>
          <Link href={href}>{item.displayTitle}</Link>
        </h3>
        <p className="card-excerpt">{item.excerpt}</p>

        <div className="card-meta">
          <span title={item.location}>
            <MapPin size={14} strokeWidth={1.8} />
            {shortLocation(item.location)}
          </span>
          <span>
            <CalendarDays size={14} strokeWidth={1.8} />
            {item.isMatchPreview ? `Match date: ${formatDeadline(item.date)}` : formatDeadline(item.deadline)}
          </span>
        </div>

        {showPlan && item.applyUrl && <ApplicationProgressBadge slug={item.slug} />}

        <div className="card-bottom">
          <span className={`application-status ${status.state}`}>
            <span />
            {status.label}
          </span>
          <Link href={href} aria-label={`View ${item.displayTitle}`}>
            {item.isMatchPreview ? 'Read guide' : 'View details'}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function CompactCard({ opportunity }: { opportunity: Opportunity }) {
  const status = applicationStatus(opportunity);
  return (
    <Link className="compact-card" href={`/${opportunity.category}/${opportunity.slug}`}>
      <span className="compact-thumb">
        <img src={opportunity.image} alt={opportunity.imageAlt} loading="lazy" decoding="async" width={160} height={100} />
      </span>
      <span className="compact-content">
        <span className="compact-organization">{opportunity.organization}</span>
        <h3>{opportunity.displayTitle}</h3>
        <span className="compact-meta">
          <MapPin size={12} />
          {shortLocation(opportunity.location)}
          <span>·</span>
          {formatDeadline(opportunity.deadline)}
          {status.state === 'closed' && <span className="compact-closed">Closed</span>}
        </span>
      </span>
      <ArrowUpRight size={20} className="compact-arrow" />
    </Link>
  );
}
