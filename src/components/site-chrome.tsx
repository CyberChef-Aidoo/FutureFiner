'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Bookmark, BriefcaseBusiness, CalendarDays, Camera, ChevronDown, Compass, Globe2, GraduationCap, Heart, Lightbulb, LoaderCircle, Mail, Menu, Search, Sprout, Trophy, X } from 'lucide-react';
import { categories, getCategory, shortLocation } from '@/lib/categories';
import { contactEmail, communityChannelUrl } from '@/lib/contact';
import type { Opportunity } from '@/lib/types';
import { useSaved } from './providers';
import { SeasonalTopRibbon } from './seasonal-banner';

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Future Finder home" className={`brand${light ? ' brand-light' : ''}`}>
      <span className="brand-symbol"><Compass size={30} strokeWidth={1.9} /></span>
      <span className="brand-name">
        future<span>finder</span>
        <small>OPPORTUNITIES FOR AFRICAN YOUTH</small>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [opportunitiesOpen, setOpportunitiesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);
  const { saved } = useSaved();
  const categoryIcons = [BriefcaseBusiness, GraduationCap, Globe2, Lightbulb, Sprout];
  const isOpportunity = pathname.startsWith('/opportunities') || categories.some(category => pathname.startsWith(`/${category.slug}`));
  const closeMenus = () => { setMenuOpen(false); setOpportunitiesOpen(false); };

  useEffect(() => { setMenuOpen(false); setOpportunitiesOpen(false); setSearchOpen(false); }, [pathname]);
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (dropdown.current && !dropdown.current.contains(event.target as Node)) setOpportunitiesOpen(false);
    }
    function shortcuts(event: KeyboardEvent) {
      if (event.key === 'Escape') { setMenuOpen(false); setOpportunitiesOpen(false); }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        closeMenus();
        setSearchOpen(true);
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', shortcuts);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', shortcuts);
    };
  }, []);

  return (
    <>
      <SeasonalTopRibbon />

      <header className="site-header">
        <div className="container header-inner">
          <Brand />

          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/" className={pathname === '/' ? 'active' : ''} aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>
            <div className="nav-disclosure" ref={dropdown} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpportunitiesOpen(false); }}>
              <button
                type="button"
                className={`nav-disclosure-trigger${isOpportunity ? ' active' : ''}`}
                aria-expanded={opportunitiesOpen}
                aria-controls="opportunities-menu"
                onClick={() => setOpportunitiesOpen(!opportunitiesOpen)}
              >
                Opportunities <ChevronDown size={14} />
              </button>
              {opportunitiesOpen && (
                <div className="nav-dropdown" id="opportunities-menu">
                  <p>BROWSE BY PATHWAY</p>
                  {categories.map((category, index) => {
                    const Icon = categoryIcons[index];
                    return (
                      <Link key={category.slug} href={`/${category.slug}`} onClick={closeMenus}>
                        <span className={`dropdown-icon ${category.color}`}><Icon size={19} strokeWidth={1.7} /></span>
                        <span><strong>{category.label}</strong><small>{category.short}</small></span>
                        <ArrowUpRight size={15} />
                      </Link>
                    );
                  })}
                  <Link href="/opportunities?closing=14" className="dropdown-all" onClick={closeMenus}>
                    Closing within 14 days <ArrowUpRight size={15} />
                  </Link>
                  <Link href="/world-cup" className="dropdown-all" onClick={closeMenus}>
                    World Cup 2026 match guides <Trophy size={14} />
                  </Link>
                  <Link href="/opportunities" className="dropdown-all" onClick={closeMenus}>
                    Explore all 154 listings <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </div>
            <Link href="/world-cup" className={pathname === '/world-cup' ? 'active' : ''} aria-current={pathname === '/world-cup' ? 'page' : undefined}>World Cup ’26</Link>
            <Link href="/events" className={pathname === '/events' ? 'active' : ''} aria-current={pathname === '/events' ? 'page' : undefined}>Events & Courses</Link>
            <Link href="/videos" className={pathname === '/videos' ? 'active' : ''} aria-current={pathname === '/videos' ? 'page' : undefined}>Watch & learn</Link>
            <Link href="/about" className={pathname === '/about' ? 'active' : ''} aria-current={pathname === '/about' ? 'page' : undefined}>About us</Link>
            <Link href="/volunteer" className={`nav-volunteer${pathname === '/volunteer' ? ' active' : ''}`} aria-current={pathname === '/volunteer' ? 'page' : undefined}>
              Volunteer <Heart size={13} />
            </Link>
          </nav>

          <div className="header-actions">
            <button className="icon-button header-search" onClick={() => { closeMenus(); setSearchOpen(true); }} aria-label="Search opportunities">
              <Search size={20} strokeWidth={1.8} />
            </button>
            <Link className="icon-button header-saved" href="/saved" aria-label={`Saved opportunities${saved.length ? ` (${saved.length})` : ''}`}>
              <Bookmark size={19} strokeWidth={1.8} />
              {saved.length > 0 && <span className="saved-count">{saved.length}</span>}
            </Link>
            <Link className="button button-red header-subscribe" href="/submit">
              Submit listing <ArrowUpRight size={15} />
            </Link>
            <button className="icon-button mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-menu">
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        <nav className="mobile-quick-links" aria-label="Quick navigation">
          <Link href="/opportunities" className={isOpportunity ? 'active' : ''} onClick={closeMenus}>Opportunities</Link>
          <Link href="/events" className={pathname === '/events' ? 'active' : ''} onClick={closeMenus}><CalendarDays size={12} />Events & Courses</Link>
          <Link href="/world-cup" className={pathname === '/world-cup' ? 'active' : ''} onClick={closeMenus}><Trophy size={12} />WC ’26</Link>
          <Link href="/about" className={pathname === '/about' ? 'active' : ''} onClick={closeMenus}>About us</Link>
          <Link href="/volunteer" className={pathname === '/volunteer' ? 'active' : ''} onClick={closeMenus}><Heart size={12} />Volunteer</Link>
        </nav>

        {menuOpen && (
          <nav className="mobile-nav container" id="mobile-menu" aria-label="Mobile navigation">
            <Link href="/" onClick={closeMenus}>Home <ArrowUpRight size={16} /></Link>
            <div className="mobile-menu-label">PATHWAYS & SPECIAL HUBS</div>
            {categories.map(category => (
              <Link key={category.slug} href={`/${category.slug}`} onClick={closeMenus}>
                {category.label}<ArrowUpRight size={16} />
              </Link>
            ))}
            <Link href="/events" onClick={closeMenus}>Events & Courses (Tech Wrap, OMCP & Cisco) <CalendarDays size={16} /></Link>
            <Link href="/opportunities?q=World+Cup+2026" onClick={closeMenus}>World Cup 2026 match guides <Trophy size={16} /></Link>
            <Link href="/opportunities?closing=14" onClick={closeMenus}>Closing within 14 days <ArrowUpRight size={16} /></Link>
            <Link href="/videos" onClick={closeMenus}>Watch & learn video guides <ArrowUpRight size={16} /></Link>
            <div className="mobile-menu-label">COMMUNITY & MISSION</div>
            <Link href="/about" onClick={closeMenus}>About us & our team <ArrowUpRight size={16} /></Link>
            <Link href="/volunteer" onClick={closeMenus}>Volunteer with us <Heart size={16} /></Link>
            <Link href="/submit" onClick={closeMenus}>Submit an opportunity <ArrowUpRight size={16} /></Link>
            <Link href="/contact" onClick={closeMenus}>Contact the team <Mail size={16} /></Link>
            <Link href="/saved" onClick={closeMenus}>Saved shortlist <Bookmark size={16} /></Link>
          </nav>
        )}
      </header>

      <SearchDialog open={searchOpen} close={() => setSearchOpen(false)} />
    </>
  );
}

function SearchDialog({ open, close }: { open: boolean; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal();
    else if (!open && ref.current?.open) ref.current?.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    setLoading(true);
    setError('');
    const timer = setTimeout(() => {
      fetch(`/api/opportunities?q=${encodeURIComponent(query)}`, { signal: controller.signal })
        .then(async response => {
          const data = await response.json();
          if (!response.ok) throw new Error(data.error);
          setItems(data.items || []);
        })
        .catch(err => { if (err.name !== 'AbortError') setError('Search is unavailable. Please try again.'); })
        .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    }, 160);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [query, open]);

  return (
    <dialog ref={ref} className="search-dialog" onClose={close} onClick={event => { if (event.target === event.currentTarget) close(); }} aria-label="Search opportunities">
      <div className="search-dialog-content">
        <div className="search-dialog-title">
          <div>
            <span className="eyebrow">INSTANT DISCOVERY</span>
            <h2>Search 154 opportunities & match guides</h2>
          </div>
          <button className="icon-button" onClick={close} aria-label="Close search"><X size={21} /></button>
        </div>
        <form className="search-form" action="/opportunities">
          <Search size={20} />
          <input
            autoFocus
            name="q"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Try “Ghana vs Croatia”, “Oxford”, “Remote”, or “GCB”"
            aria-label="Search by keyword"
          />
          <button type="submit" className="button button-red">Search <ArrowRight size={16} /></button>
        </form>
        <p className="search-hint">{query ? 'MATCHING ARTICLES' : 'RECENTLY PUBLISHED'}</p>
        <div className="search-results">
          {loading ? (
            <p className="search-state"><LoaderCircle size={21} className="spin" />Searching listings…</p>
          ) : error ? (
            <p className="search-state">{error}</p>
          ) : items.length ? (
            items.slice(0, 6).map(item => (
              <Link key={item.slug} href={`/${item.category}/${item.slug}`} className="search-result" onClick={close}>
                <img src={item.image} alt="" className="search-result-thumb" width={64} height={36} loading="lazy" />
                <span>
                  <strong>{item.displayTitle}</strong>
                  <small>{getCategory(item.category)?.label} <span>·</span> {shortLocation(item.location)}</small>
                </span>
                <ArrowUpRight size={18} />
              </Link>
            ))
          ) : (
            <div className="empty-state">
              <Search size={28} />
              <h3>No matches found</h3>
              <p>Try a country, scholarship name, role, or World Cup team.</p>
            </div>
          )}
        </div>
        <div className="search-bottom">
          <span>Tip: Press ⌘K or Ctrl+K anytime to search.</span>
          <Link href={`/opportunities?q=${encodeURIComponent(query)}`} onClick={close}>
            Browse full directory <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </dialog>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Brand light />
          <p>Connecting African and Ghanaian youth with verified jobs, scholarships, global summits, and practical career pathways—always free to explore.</p>
          <div className="social-links">
            <a href="https://www.instagram.com/futurefinder.blog" target="_blank" rel="noreferrer" aria-label="Future Finder on Instagram"><Camera size={18} /></a>
            <a href={communityChannelUrl} target="_blank" rel="noreferrer" aria-label="Future Finder WhatsApp channel"><Globe2 size={18} /></a>
            <a href={`mailto:${contactEmail}`} aria-label="Email Future Finder"><Mail size={18} /></a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Opportunity pathways</h3>
          {categories.map(category => (
            <Link key={category.slug} href={`/${category.slug}`}>{category.label}</Link>
          ))}
          <Link href="/opportunities?q=World+Cup+2026">World Cup 2026 guides</Link>
        </div>

        <div className="footer-column">
          <h3>Events & courses</h3>
          <Link href="/events">Events & Courses Center</Link>
          <Link href="/events?view=courses">One Million Coders & Cisco Courses</Link>
          <Link href="/videos">Watch & learn guides</Link>
          <Link href="/about">About Future Finder</Link>
          <Link href="/about#team">Meet our 9-member team</Link>
          <Link href="/volunteer" className="footer-volunteer-link">Volunteer with us <Heart size={12} /></Link>
          <Link href="/submit">Submit an opportunity</Link>
          <Link href="/contact">Contact us</Link>
        </div>

        <div className="footer-community">
          <span className="eyebrow">WHATSAPP ALERTS</span>
          <h3>Never miss an open deadline.</h3>
          <p>Get curated scholarships, trainee roles, and live event reminders straight on WhatsApp.</p>
          <a className="footer-community-link" href={communityChannelUrl} target="_blank" rel="noreferrer">
            Join the WhatsApp channel <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Future Finder. All rights reserved.</p>
        <span>Operated from Ghana · Built for fast mobile access.</span>
        <div>
          <Link href="/saved">Saved shortlist</Link>
          <Link href="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
