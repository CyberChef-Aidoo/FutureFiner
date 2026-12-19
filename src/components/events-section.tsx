'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarDays, CalendarPlus, CheckCircle2, Clock, Cpu, Download, Eye, Globe2, GraduationCap, LoaderCircle, MapPin, PlayCircle, Search, Sparkles, Ticket, X } from 'lucide-react';
import { formatEventDateBadge, getSortedEvents, type CommunityEvent } from '@/lib/events';
import { getSortedCourses } from '@/lib/courses';
import { CourseCard, GrowthCoursesCatalog } from './growth-courses';
import { useSaved } from './providers';

function SmartEventLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function EventCalendarButton({ eventId, compact = false }: { eventId: string; compact?: boolean }) {
  const [busy, setBusy] = useState(false);
  const { notify } = useSaved();

  async function handleDownload() {
    if (busy) return;
    setBusy(true);
    try {
      const response = await fetch(`/api/events/${encodeURIComponent(eventId)}/calendar`, { cache: 'no-store' });
      if (!response.ok) throw new Error('Calendar file unavailable.');
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `future-finder-${eventId}.ics`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      notify('Event saved to a .ics calendar file for your phone or desktop.');
    } catch {
      notify('Could not download the calendar file right now. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      className={compact ? 'event-ics-link' : 'button button-outline event-ics-btn'}
      onClick={handleDownload}
      disabled={busy}
      aria-label="Add event to calendar"
    >
      {busy ? <LoaderCircle size={15} className="spin" /> : <CalendarPlus size={15} />}
      <span>{busy ? 'Preparing…' : 'Add to calendar'}</span>
    </button>
  );
}

function EventPosterModal({
  event,
  onClose,
}: {
  event: CommunityEvent | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (event && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
    } else if (!event && dialogRef.current?.open) {
      dialogRef.current?.close();
    }
  }, [event]);

  return (
    <dialog
      ref={dialogRef}
      className="seasonal-modal"
      aria-labelledby="event-poster-modal-title"
      onClose={onClose}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      {event && (
        <div className="seasonal-modal-content">
          <div className="seasonal-modal-header">
            <div>
              <span className="eyebrow">{event.category} · {event.country} · {event.costLabel}</span>
              <h2 id="event-poster-modal-title">{event.title}</h2>
            </div>
            <button type="button" className="icon-button" onClick={onClose} aria-label="Close event preview">
              <X size={21} />
            </button>
          </div>
          <div className="seasonal-modal-stage" style={{ marginTop: 14 }}>
            <img src={event.image} alt={event.imageAlt} width={960} height={540} />
          </div>
          <div className="seasonal-modal-footer">
            <p>{event.description}</p>
            <div className="seasonal-modal-actions">
              <SmartEventLink href={event.ctaHref} className="button button-red">
                {event.ctaLabel} <ArrowUpRight size={16} />
              </SmartEventLink>
              {!event.isPast && <EventCalendarButton eventId={event.id} />}
              <a href={event.image} download={`future-finder-${event.id}.jpg`} className="button button-outline">
                <Download size={15} /> Download banner
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function UpcomingEventsSection() {
  // Unified Events & Courses section on Homepage: Tech & AI Events (led by Tech Wrap Up 2.0) + One Million Coders & Cisco Courses!
  const [view, setView] = useState<'tech-events' | 'courses' | 'ghana' | 'free'>('tech-events');
  const [previewEvent, setPreviewEvent] = useState<CommunityEvent | null>(null);

  const allActive = getSortedEvents().filter(item => !item.isPast);
  const techEvents = allActive.filter(item => item.category === 'Tech & AI');
  const ghanaEvents = allActive.filter(item => item.region === 'Ghana');
  const freeEvents = allActive.filter(item => item.isFree);
  const allCourses = getSortedCourses();
  const topCourses = [
    ...allCourses.filter(c => c.platformGroup === 'Generation Ghana').slice(0, 2),
    ...allCourses.filter(c => c.platformGroup === 'One Million Coders & Ghana Telcos').slice(0, 2),
    ...allCourses.filter(c => c.platformGroup === 'Cisco NetAcad & Cisco U.').slice(0, 2),
  ];

  const pool =
    view === 'tech-events'
      ? techEvents
      : view === 'ghana'
        ? ghanaEvents
        : freeEvents;

  // Feature Tech Wrap Up 2.0: The Next Wave (Google AI Community Center, Accra — Free Entry) right at the top!
  const featured = pool.find(item => item.id === 'tech-wrap-up-accra-2026') || pool[0];
  const rest = pool.filter(item => item.id !== featured.id).slice(0, 3);
  const featuredBadge = formatEventDateBadge(featured.startDate);

  return (
    <section className="events-home-section section-space" id="upcoming-events" aria-labelledby="upcoming-events-heading">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><Cpu size={14} /> EVENTS & COURSES</span>
            <h2 id="upcoming-events-heading">Tech Wrap, Ghana summits & verified online courses<span className="heading-dot">.</span></h2>
            <p>
              Free events & courses come first—featuring <strong>Tech Wrap Up 2.0 (Accra)</strong>, <strong>Generation Ghana</strong>, <strong>One Million Coders</strong>, and <strong>Cisco NetAcad</strong> ({allCourses.length} courses) alongside {allActive.length} verified events.
            </p>
          </div>
          <Link href="/events" className="button button-outline section-link">
            Open Events & Courses ({allActive.length + allCourses.length}) <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="home-filter-row">
          <div className="home-tabs" role="group" aria-label="Switch between Events and Courses">
            <button
              type="button"
              className={view === 'tech-events' ? 'active' : ''}
              aria-pressed={view === 'tech-events'}
              onClick={() => setView('tech-events')}
            >
              Tech & AI Events ({techEvents.length})
            </button>
            <button
              type="button"
              className={view === 'courses' ? 'active' : ''}
              aria-pressed={view === 'courses'}
              onClick={() => setView('courses')}
            >
              Generation Ghana, OMCP & Cisco ({allCourses.length})
            </button>
            <button
              type="button"
              className={view === 'ghana' ? 'active' : ''}
              aria-pressed={view === 'ghana'}
              onClick={() => setView('ghana')}
            >
              Ghana Events ({ghanaEvents.length})
            </button>
            <button
              type="button"
              className={view === 'free' ? 'active' : ''}
              aria-pressed={view === 'free'}
              onClick={() => setView('free')}
            >
              Free Events ({freeEvents.length})
            </button>
          </div>
          <Link href={view === 'courses' ? '/events?view=courses' : '/events'} className="text-link">
            {view === 'courses' ? `Browse all ${allCourses.length} digital skills` : 'Explore full Events & Courses hub'} <ArrowRight size={14} />
          </Link>
        </div>

        {view === 'courses' ? (
          <div className="card-grid">
            {topCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="events-home-grid">
            <article className="event-featured-card">
              <button
                type="button"
                className="event-featured-media event-media-btn"
                onClick={() => setPreviewEvent(featured)}
                aria-label={`Preview banner for ${featured.title}`}
              >
                <img src={featured.image} alt={featured.imageAlt} loading="lazy" decoding="async" width={960} height={540} />
                <div className="event-date-pill">
                  <span>{featuredBadge.month}</span>
                  <strong>{featuredBadge.day}</strong>
                  <small>{featuredBadge.year}</small>
                </div>
                <span className="event-format-badge">{featured.format}</span>
                {featured.isFree && <span className="event-free-ribbon">FREE ENTRY</span>}
              </button>
              <div className="event-featured-body">
                <div className="event-timeline-tags">
                  <span className={featured.isFree ? 'event-cost-pill is-free' : 'event-cost-pill'}>
                    <Ticket size={11} /> {featured.costLabel}
                  </span>
                  <span className={`event-cat-pill${featured.category === 'Tech & AI' ? ' is-tech' : ''}`}>{featured.category}</span>
                  <span className="event-region-pill"><Globe2 size={11} /> {featured.country}</span>
                </div>
                <h3><SmartEventLink href={featured.ctaHref}>{featured.title}</SmartEventLink></h3>
                <p className="event-featured-sub">{featured.subtitle}</p>
                <p className="event-featured-desc">{featured.description}</p>
                <div className="event-meta-list">
                  <span><Clock size={15} /> {featured.timeLabel}</span>
                  <span><MapPin size={15} /> {featured.location}</span>
                </div>
                <ul className="event-highlights">
                  {featured.highlights.map(point => (
                    <li key={point}><CheckCircle2 size={14} /> {point}</li>
                  ))}
                </ul>
                <div className="event-featured-actions">
                  <SmartEventLink href={featured.ctaHref} className="button button-red">
                    {featured.ctaLabel} <ArrowUpRight size={16} />
                  </SmartEventLink>
                  <EventCalendarButton eventId={featured.id} />
                </div>
              </div>
            </article>

            <div className="event-timeline-stack">
              {rest.map(event => {
                const badge = formatEventDateBadge(event.startDate);
                return (
                  <article className="event-timeline-card has-thumb" key={event.id}>
                    <button
                      type="button"
                      className="event-timeline-thumb"
                      onClick={() => setPreviewEvent(event)}
                      aria-label={`Preview banner for ${event.title}`}
                    >
                      <img src={event.image} alt={event.imageAlt} loading="lazy" decoding="async" width={360} height={203} />
                      <span className="event-thumb-date">
                        <span>{badge.month}</span>
                        <strong>{badge.day}</strong>
                      </span>
                      {event.isFree && <span className="event-thumb-free">FREE</span>}
                    </button>

                    <div className="event-timeline-content">
                      <div className="event-timeline-tags">
                        <span className={event.isFree ? 'event-cost-pill is-free' : 'event-cost-pill'}>
                          {event.isFree ? 'FREE' : event.costLabel}
                        </span>
                        <span className={`event-cat-pill${event.category === 'Tech & AI' ? ' is-tech' : ''}`}>{event.category}</span>
                        <span className="event-region-pill">{event.country}</span>
                      </div>
                      <h3><SmartEventLink href={event.ctaHref}>{event.title}</SmartEventLink></h3>
                      <p className="event-timeline-meta">
                        <span><Clock size={13} /> {event.timeLabel}</span>
                        <span><MapPin size={13} /> {event.location}</span>
                      </p>
                      <div className="event-timeline-actions">
                        <SmartEventLink href={event.ctaHref} className="text-link">
                          {event.ctaLabel} <ArrowUpRight size={14} />
                        </SmartEventLink>
                        <EventCalendarButton eventId={event.id} compact />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <EventPosterModal event={previewEvent} onClose={() => setPreviewEvent(null)} />
    </section>
  );
}

// Tech & AI category strictly precedes all other event types!
const FILTER_TABS = [
  'All Events',
  'Tech & AI',
  'Founder & Venture',
  'Youth & Leadership',
  'Free Events',
  'Ghana',
  'Africa & World',
  'Past Replays',
] as const;

export type EventFilterTab = (typeof FILTER_TABS)[number];
export type EventsAndCoursesView = 'both' | 'events' | 'courses';

export function EventsHub({
  initialTab = 'All Events',
  initialView = 'both',
}: {
  initialTab?: EventFilterTab;
  initialView?: EventsAndCoursesView;
}) {
  const [hubView, setHubView] = useState<EventsAndCoursesView>(initialView);
  const [tab, setTab] = useState<EventFilterTab>(initialTab);
  const [query, setQuery] = useState('');
  const [previewEvent, setPreviewEvent] = useState<CommunityEvent | null>(null);

  const sorted = getSortedEvents();
  const allCourses = getSortedCourses();

  const filtered = sorted.filter((event: CommunityEvent) => {
    const matchesTab =
      tab === 'All Events'
        ? !event.isPast
        : tab === 'Tech & AI'
          ? !event.isPast && event.category === 'Tech & AI'
          : tab === 'Founder & Venture'
            ? !event.isPast && event.category === 'Founder & Venture'
            : tab === 'Youth & Leadership'
              ? !event.isPast && event.category === 'Youth & Leadership'
              : tab === 'Free Events'
                ? !event.isPast && event.isFree
                : tab === 'Ghana'
                  ? !event.isPast && event.region === 'Ghana'
                  : tab === 'Africa & World'
                    ? !event.isPast && (event.region === 'Africa' || event.region === 'Global')
                    : Boolean(event.isPast);

    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      `${event.title} ${event.subtitle} ${event.location} ${event.country} ${event.category} ${event.costLabel} ${event.description} ${event.highlights.join(' ')}`
        .toLowerCase()
        .includes(q);

    return matchesTab && matchesQuery;
  });

  const activeUpcoming = sorted.filter(e => !e.isPast);
  const techCount = activeUpcoming.filter(e => e.category === 'Tech & AI').length;
  const founderCount = activeUpcoming.filter(e => e.category === 'Founder & Venture').length;
  const youthCount = activeUpcoming.filter(e => e.category === 'Youth & Leadership').length;
  const freeCount = activeUpcoming.filter(e => e.isFree).length;
  const ghanaCount = activeUpcoming.filter(e => e.region === 'Ghana').length;

  return (
    <section className="events-hub-section section-space">
      <div className="container">
        {/* Unified Events & Courses Top Switcher */}
        <div className="events-courses-mode-bar" role="group" aria-label="Choose Events, Courses, or Both">
          <button
            type="button"
            className={`mode-switch-btn${hubView === 'both' ? ' active' : ''}`}
            aria-pressed={hubView === 'both'}
            onClick={() => setHubView('both')}
          >
            <Sparkles size={15} /> Events & Courses ({activeUpcoming.length + allCourses.length})
          </button>
          <button
            type="button"
            className={`mode-switch-btn${hubView === 'events' ? ' active' : ''}`}
            aria-pressed={hubView === 'events'}
            onClick={() => setHubView('events')}
          >
            <CalendarDays size={15} /> Upcoming Events ({activeUpcoming.length})
          </button>
          <button
            type="button"
            className={`mode-switch-btn${hubView === 'courses' ? ' active' : ''}`}
            aria-pressed={hubView === 'courses'}
            onClick={() => setHubView('courses')}
          >
            <GraduationCap size={15} /> Online Courses ({allCourses.length})
          </button>
        </div>

        {(hubView === 'both' || hubView === 'events') && (
          <div className="events-sub-block">
            <div className="section-heading" style={{ marginBottom: 20 }}>
              <div>
                <span className="eyebrow"><Cpu size={14} /> FREE EVENTS FIRST · TECH & AI PRIORITIZED</span>
                <h2>Upcoming Events & Tech Wrap<span className="heading-dot">.</span></h2>
                <p>Featuring <strong>Tech Wrap Up 2.0 (Google AI Community Center, Accra)</strong>, Ghana & African tech summits, and global conferences.</p>
              </div>
            </div>

            <div className="events-hub-toolbar">
              <div className="category-filter-pills" role="group" aria-label="Filter events by category or region">
                {FILTER_TABS.map(label => {
                  const suffix =
                    label === 'All Events'
                      ? ` (${activeUpcoming.length})`
                      : label === 'Tech & AI'
                        ? ` (${techCount})`
                        : label === 'Founder & Venture'
                          ? ` (${founderCount})`
                          : label === 'Youth & Leadership'
                            ? ` (${youthCount})`
                            : label === 'Free Events'
                              ? ` (${freeCount})`
                              : label === 'Ghana'
                                ? ` (${ghanaCount})`
                                : '';
                  return (
                    <button
                      key={label}
                      type="button"
                      className={tab === label ? 'active' : ''}
                      aria-pressed={tab === label}
                      onClick={() => setTab(label)}
                    >
                      {label}{suffix}
                    </button>
                  );
                })}
              </div>

              <div className="events-hub-search">
                <Search size={17} />
                <input
                  type="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search Tech Wrap, Accra, Free, Google Accra, AI, Nairobi…"
                  aria-label="Search events by city, country, or keyword"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label="Clear event search">
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>

            <div className="browse-toolbar events-count-bar">
              <p>
                Showing <strong>{filtered.length}</strong> verified {filtered.length === 1 ? 'event' : 'events'}
                {(tab !== 'All Events' || query) && (
                  <button
                    type="button"
                    className="reset-filters"
                    onClick={() => { setTab('All Events'); setQuery(''); }}
                  >
                    Reset filters <X size={12} />
                  </button>
                )}
              </p>
              <span><Ticket size={14} /> Free events listed first · Tech & AI category prioritized</span>
            </div>

            {filtered.length > 0 ? (
              <div className="events-hub-grid">
                {filtered.map(event => {
                  const badge = formatEventDateBadge(event.startDate);
                  return (
                    <article className={`event-hub-card${event.isPast ? ' is-replay' : ''}${event.isFree ? ' is-free-card' : ''}`} key={event.id}>
                      <button
                        type="button"
                        className="event-hub-media event-media-btn"
                        onClick={() => setPreviewEvent(event)}
                        aria-label={`Preview banner for ${event.title}`}
                      >
                        <img src={event.image} alt={event.imageAlt} loading="lazy" decoding="async" width={960} height={540} />
                        <div className="event-date-pill">
                          <span>{badge.month}</span>
                          <strong>{badge.day}</strong>
                          <small>{badge.year}</small>
                        </div>
                        <span className={`event-format-badge${event.isPast ? ' replay' : ''}`}>
                          {event.isPast ? <><PlayCircle size={13} /> Replay</> : event.format}
                        </span>
                        {event.isFree && !event.isPast && <span className="event-free-ribbon">FREE ENTRY</span>}
                        <span className="event-zoom-chip"><Eye size={13} /> Enlarge</span>
                      </button>
                      <div className="event-hub-body">
                        <div className="event-timeline-tags">
                          <span className={event.isFree ? 'event-cost-pill is-free' : 'event-cost-pill'}>
                            <Ticket size={11} /> {event.costLabel}
                          </span>
                          <span className={`event-cat-pill${event.category === 'Tech & AI' ? ' is-tech' : ''}`}>{event.category}</span>
                          <span className="event-region-pill"><Globe2 size={11} /> {event.country}</span>
                        </div>
                        <h2>{event.title}</h2>
                        <p className="event-hub-sub">{event.subtitle}</p>
                        <p className="event-hub-desc">{event.description}</p>
                        <div className="event-meta-list">
                          <span><Clock size={14} /> {event.timeLabel}</span>
                          <span><MapPin size={14} /> {event.location}</span>
                        </div>
                        <ul className="event-highlights">
                          {event.highlights.map(point => (
                            <li key={point}><CheckCircle2 size={14} /> {point}</li>
                          ))}
                        </ul>
                        <div className="event-hub-actions">
                          <SmartEventLink href={event.ctaHref} className="button button-red">
                            {event.ctaLabel} <ArrowUpRight size={16} />
                          </SmartEventLink>
                          {!event.isPast && <EventCalendarButton eventId={event.id} />}
                          {event.secondaryHref && event.secondaryLabel && (
                            <SmartEventLink href={event.secondaryHref} className="text-link">
                              {event.secondaryLabel} <ArrowRight size={14} />
                            </SmartEventLink>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state browser-empty">
                <span className="empty-icon"><Search size={28} /></span>
                <h2>No matching events found</h2>
                <p>Try searching for “Tech Wrap”, “Accra”, “Free”, “Google Accra”, “Nairobi”, or clear your filters.</p>
                <button type="button" className="button button-red" onClick={() => { setTab('All Events'); setQuery(''); }}>
                  Show all events <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        )}

        {(hubView === 'both' || hubView === 'courses') && (
          <div className={hubView === 'both' ? 'courses-sub-block' : undefined}>
            <GrowthCoursesCatalog embeddedInEventsHub />
          </div>
        )}

        <div className="events-host-banner">
          <div className="events-host-icon"><Sparkles size={24} /></div>
          <div>
            <h3>Hosting a tech meetup, hackathon, or free digital skills course?</h3>
            <p>Share verified event dates, official course links, and free student passes with the Future Finder editorial team.</p>
          </div>
          <Link href="/submit" className="button button-dark">
            Submit event or course <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <EventPosterModal event={previewEvent} onClose={() => setPreviewEvent(null)} />
    </section>
  );
}
