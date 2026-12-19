'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CalendarDays, Globe2, Search, Trophy, X } from 'lucide-react';
import { formatDeadline } from '@/lib/categories';
import type { Opportunity } from '@/lib/types';
import { SaveButton } from './providers';

const HOME_FILTERS = [
  { id: 'featured', label: 'Featured Clashes' },
  { id: 'ghana', label: 'Black Stars (Ghana)' },
  { id: 'africa', label: 'African Nations' },
  { id: 'knockout', label: 'Knockout & Derbies' },
] as const;

function matchesGroup(item: Opportunity, group: string): boolean {
  const hay = `${item.slug} ${item.title} ${item.tags.join(' ')}`.toLowerCase();
  if (group === 'ghana') return hay.includes('ghana');
  if (group === 'africa') {
    return /ghana|senegal|ivory-coast|ivory coast|egypt|algeria|morocco|dr-congo|dr congo|south-africa|south africa|cape-verde|cape verde/.test(hay);
  }
  if (group === 'knockout') {
    return /round of 32|round of 16|decider|england-vs-croatia|spain-vs-portugal|brazil|argentina/.test(hay);
  }
  return true;
}

export function WorldCupMatchCard({ match, priority = false }: { match: Opportunity; priority?: boolean }) {
  const href = `/${match.category}/${match.slug}`;
  return (
    <article className="wc-poster-card">
      <div className="wc-poster-frame">
        <Link href={href} className="wc-poster-link" aria-label={`Open ${match.title}`}>
          <img
            src={match.image}
            alt={match.imageAlt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            width={1200}
            height={675}
          />
        </Link>
        <SaveButton slug={match.slug} />
      </div>
      <div className="wc-poster-body">
        <div className="wc-poster-meta">
          <span><CalendarDays size={13} /> {formatDeadline(match.date)}</span>
          <span><Globe2 size={13} /> {match.location}</span>
        </div>
        <h3>
          <Link href={href}>{match.title}</Link>
        </h3>
        <p>{match.excerpt}</p>
        <div className="wc-poster-footer">
          <span className="wc-guide-pill">{match.kind}</span>
          <Link href={href} className="wc-explore-link">
            Match & scholarships <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function WorldCupSpotlight({ matches }: { matches: Opportunity[] }) {
  const [filter, setFilter] = useState<(typeof HOME_FILTERS)[number]['id']>('featured');
  if (!matches.length) return null;

  const filtered = matches.filter(item => matchesGroup(item, filter));
  const visible = filtered.slice(0, 6);

  return (
    <section className="wc-spotlight-section section-space" id="world-cup-2026" aria-labelledby="wc-spotlight-heading">
      <div className="container">
        <div className="section-heading wc-heading">
          <div>
            <span className="eyebrow wc-eyebrow"><Trophy size={14} /> WORLD CUP 2026 × GLOBAL PATHWAYS</span>
            <h2 id="wc-spotlight-heading">Rep your side. Unlock global opportunities<span className="heading-dot">.</span></h2>
            <p>Explore 26 World Cup 2026 fixtures featuring custom embroidered flag-crest artwork—each paired with scholarships, study routes, and career guides.</p>
          </div>
          <Link href="/world-cup" className="button button-cream section-link">
            View all {matches.length} matches <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="wc-filter-bar" role="group" aria-label="Filter World Cup matches">
          {HOME_FILTERS.map(tab => (
            <button
              key={tab.id}
              type="button"
              className={`wc-filter-pill${filter === tab.id ? ' active' : ''}`}
              aria-pressed={filter === tab.id}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="wc-poster-grid">
          {visible.map((match, idx) => (
            <WorldCupMatchCard key={match.slug} match={match} priority={idx < 2} />
          ))}
        </div>

        <div className="wc-bottom-cta">
          <p>Showing {visible.length} of {matches.length} World Cup 2026 match & scholarship guides.</p>
          <Link href="/world-cup" className="button button-red">
            Browse all {matches.length} match posters <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const HUB_FILTERS = [
  { id: 'all', label: 'All 26 Matches' },
  { id: 'ghana', label: 'Black Stars (Ghana)' },
  { id: 'africa', label: 'African Contenders' },
  { id: 'knockout', label: 'Knockout & Derbies' },
] as const;

export function WorldCupDirectory({ matches }: { matches: Opportunity[] }) {
  const [filter, setFilter] = useState<(typeof HUB_FILTERS)[number]['id']>('all');
  const [query, setQuery] = useState('');

  const matching = matches.filter(item => {
    const groupOk = filter === 'all' || matchesGroup(item, filter);
    const q = query.trim().toLowerCase();
    const textOk = !q || `${item.title} ${item.location} ${item.excerpt} ${item.tags.join(' ')}`.toLowerCase().includes(q);
    return groupOk && textOk;
  });

  return (
    <section className="wc-hub-section section-space">
      <div className="container">
        <div className="wc-hub-toolbar">
          <div className="wc-filter-bar" role="group" aria-label="Filter matches by group">
            {HUB_FILTERS.map(tab => (
              <button
                key={tab.id}
                type="button"
                className={`wc-filter-pill${filter === tab.id ? ' active' : ''}`}
                aria-pressed={filter === tab.id}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="wc-hub-search">
            <Search size={17} />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Filter by team or country (e.g. Croatia, Senegal, France)…"
              aria-label="Filter World Cup matches"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear match filter">
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        <p className="wc-hub-count">
          Showing <strong>{matching.length}</strong> of {matches.length} World Cup 2026 match & scholarship guides
        </p>

        {matching.length > 0 ? (
          <div className="wc-poster-grid">
            {matching.map((match, idx) => (
              <WorldCupMatchCard key={match.slug} match={match} priority={idx < 3} />
            ))}
          </div>
        ) : (
          <div className="wc-empty-state">
            <h3>No matches found for “{query}”</h3>
            <p>Try searching for Ghana, Croatia, England, Senegal, France, Germany, Brazil, or Argentina.</p>
            <button type="button" className="button button-red" onClick={() => { setFilter('all'); setQuery(''); }}>
              Reset match filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
