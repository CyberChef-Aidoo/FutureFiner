'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Bookmark, CalendarDays, ChevronDown, Search, X, LoaderCircle } from 'lucide-react';
import { categories, isClosed, isClosingSoon } from '@/lib/categories';
import type { Opportunity } from '@/lib/types';
import { OpportunityCard } from './opportunity-card';
import { useSaved } from './providers';

export function HomeJobs({ items }: { items: Opportunity[] }) {
  const [filter, setFilter] = useState('All opportunities');
  const tabs = ['All opportunities', 'Internships', 'Remote'];
  const filtered = items.filter(item => !isClosed(item) && (filter === 'All opportunities' || (filter === 'Internships' ? /internship|graduate programme/i.test(item.kind) : /remote|online/i.test(item.location)))).slice(0, 3);
  return <><div className="home-filter-row"><div className="home-tabs" aria-label="Filter latest jobs">{tabs.map(tab => <button key={tab} onClick={() => setFilter(tab)} aria-pressed={filter === tab} className={tab === filter ? 'active' : ''}>{tab}</button>)}</div><span className="fresh-note"><span /> Curated with care. Always free to explore.</span></div><div className="card-grid">{filtered.map(item => <OpportunityCard opportunity={item} key={item.slug} />)}</div>{!filtered.length && <div className="empty-state"><Search size={28} /><h3>More opportunities are on the way</h3><p>Explore all jobs to find your next step.</p><Link className="text-link" href="/jobs">Browse jobs <ArrowRight size={15} /></Link></div>}</>;
}

export function OpportunityBrowser({ items, initialQuery = '', initialCategory = '', initialClosingSoon = false }: { items: Opportunity[]; initialQuery?: string; initialCategory?: string; initialClosingSoon?: boolean }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [location, setLocation] = useState('');
  const defaultStatus = initialQuery || !items.some(item => !isClosed(item)) ? 'all' : 'open';
  const [status, setStatus] = useState(initialClosingSoon ? 'open' : defaultStatus);
  const [closingSoon, setClosingSoon] = useState(initialClosingSoon);
  const [sort, setSort] = useState(initialClosingSoon ? 'deadline' : 'newest');
  const [limit, setLimit] = useState(9);
  const matching = items.filter(item => {
    const textMatch = `${item.title} ${item.organization} ${item.location} ${item.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase().trim());
    const locationMatch = !location || (location === 'remote' ? /remote|online/i.test(item.location) : location === 'europe' ? /france|germany|uk|united kingdom|netherlands|belgium|italy|spain|europe|cambridge|oxford|lithuania|sweden|finland|poland|hungary/i.test(item.location) : location === 'africa' ? /africa|ghana|kenya|accra|nigeria|ethiopia|abuja|nairobi/i.test(item.location) : item.location.toLowerCase().includes(location));
    return textMatch && locationMatch && (!category || item.category === category) && (!closingSoon || isClosingSoon(item)) && (status === 'all' || (status === 'open' ? !isClosed(item) : isClosed(item)));
  }).sort((a, b) => sort === 'title' ? a.displayTitle.localeCompare(b.displayTitle) : sort === 'deadline' ? (/^\d{4}-/.test(a.deadline) ? a.deadline : '9999').localeCompare(/^\d{4}-/.test(b.deadline) ? b.deadline : '9999') : b.date.localeCompare(a.date));
  function reset() { setQuery(''); setCategory(initialCategory); setLocation(''); setStatus(defaultStatus); setClosingSoon(false); setSort('newest'); setLimit(9); }
  function toggleClosingSoon() { setClosingSoon(current => !current); if (!closingSoon) { setSort('deadline'); setStatus('open'); } setLimit(9); }
  const hasFilters = Boolean(query || location || closingSoon || status !== defaultStatus || category !== initialCategory);

  return <div className="browser">
    {!items.some(item => !isClosed(item)) && <div className="archived-notice"><CalendarDays size={19} /><p>No open deadlines right now. Explore these past programmes while you plan your next step, and check the provider’s website for future application rounds.</p></div>}
    {!initialCategory && <div className="category-filter-pills" aria-label="Filter by category"><button className={!category ? 'active' : ''} onClick={() => { setCategory(''); setLimit(9); }}>All opportunities</button>{categories.map(item => <button key={item.slug} onClick={() => { setCategory(item.slug); setLimit(9); }} className={category === item.slug ? 'active' : ''}>{item.label}</button>)}</div>}
    <div className="browse-tools"><div className="browse-search"><Search size={20} /><input value={query} onChange={event => { setQuery(event.target.value); setLimit(9); }} placeholder="Search by title, keyword, or organisation" aria-label="Search opportunities" />{query && <button className="icon-button" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}</div><div className="browse-select"><label htmlFor="location-filter">Location</label><select id="location-filter" value={location} onChange={event => { setLocation(event.target.value); setLimit(9); }}><option value="">Anywhere in the world</option><option value="ghana">Ghana</option><option value="africa">Across Africa</option><option value="europe">Europe</option><option value="remote">Remote / Online</option><option value="united states">United States</option></select></div><div className="browse-select"><label htmlFor="status-filter">Application status</label><select id="status-filter" value={status} onChange={event => { setStatus(event.target.value); if (event.target.value === 'closed') setClosingSoon(false); setLimit(9); }}><option value="open">Upcoming / no fixed date</option><option value="all">All opportunities</option><option value="closed">Applications closed</option></select></div></div>
    <div className="browse-deadline-tools"><button type="button" className={`closing-soon-toggle${closingSoon ? ' active' : ''}`} aria-pressed={closingSoon} onClick={toggleClosingSoon}><CalendarDays size={14} />Closing within 14 days{closingSoon && <X size={12} />}</button><span>Dates come from published listings, not live availability checks.</span></div>
    <div className="browse-toolbar"><p><strong>{matching.length}</strong> {matching.length === 1 ? 'opportunity' : 'opportunities'} {closingSoon ? 'with a listed deadline within 14 days' : 'for your next chapter'}{hasFilters && <button className="reset-filters" onClick={reset}>Clear filters <X size={12} /></button>}</p><label>Sort by: <select value={sort} onChange={event => setSort(event.target.value)} aria-label="Sort opportunities"><option value="newest">Most recent</option><option value="deadline">Deadline</option><option value="title">Title A–Z</option></select></label></div>
    {matching.length ? <><div className="card-grid">{matching.slice(0, limit).map(item => <OpportunityCard key={item.slug} opportunity={item} photo={item.category === 'scholarships'} />)}</div>{limit < matching.length && <div className="load-more"><button className="button button-outline" onClick={() => setLimit(current => current + 9)}>Discover more opportunities <ChevronDown size={17} /></button><p>Showing {Math.min(limit, matching.length)} of {matching.length} opportunities</p></div>}</> : <div className="empty-state browser-empty"><span className="empty-icon"><Search size={30} /></span><h2>A different path might be waiting.</h2><p>We couldn’t find an exact match. Try a broader search or clear your filters.</p><button className="button button-red" onClick={reset}>Clear filters <ArrowRight size={16} /></button></div>}
  </div>;
}

export function SavedBrowser({ items }: { items: Opportunity[] }) {
  const { saved, loading } = useSaved();
  const filtered = items.filter(item => saved.includes(item.slug));
  if (loading) return <div className="empty-state browser-empty"><LoaderCircle className="spin" size={28} /><p>Loading your saved opportunities…</p></div>;
  return filtered.length ? <><div className="browse-toolbar"><p><strong>{filtered.length}</strong> {filtered.length === 1 ? 'opportunity' : 'opportunities'} on your shortlist</p><Link className="text-link" href="/opportunities">Find something else <ArrowRight size={15} /></Link></div><p className="saved-planner-note"><CalendarDays size={15} />Open a listing to use its private checklist or download a reminder for a fixed deadline. Your progress stays in this browser.</p><div className="card-grid">{filtered.map(item => <OpportunityCard key={item.slug} opportunity={item} showPlan />)}</div></> : <div className="empty-state browser-empty"><span className="empty-icon"><Bookmark size={32} /></span><h2>Your future shortlist starts here.</h2><p>Tap the bookmark on any opportunity to keep it here.<br />Pick up where you left off, whenever you’re ready.</p><Link href="/opportunities" className="button button-red">Explore opportunities <ArrowRight size={17} /></Link><small>Your saved opportunities and checklists are private to this browser.</small></div>;
}
