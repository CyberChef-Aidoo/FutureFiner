'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, CalendarDays, Check, ChevronLeft, ChevronRight, Globe2, GraduationCap, Heart, Lightbulb, Play, Search, Sprout } from 'lucide-react';
import { categories } from '@/lib/categories';
import { VideoTrigger } from './video-player';

const slides = [
  { image: '/images/hero-3.jpg', alt: 'Graduates celebrating the start of their next chapter together' },
  { image: '/images/matches/world-cup-2026-ghana-vs-croatia-june27.jpg', alt: 'Croatia vs Ghana World Cup 2026 hexagonal flag crest artwork' },
  { image: '/images/hero-4.jpg', alt: 'Young African students collaborating around a laptop' },
];

export function Hero({ opportunityCount }: { opportunityCount: number }) {
  const [slide, setSlide] = useState(0);

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow"><span /> TRUSTED · CLEAN · ENERGETIC</span>
          <h1 id="home-hero-title">
            Verified opportunities for <em>African youth.</em>
          </h1>
          <p>
            Search {opportunityCount} curated jobs, fully funded scholarships, upcoming global events, and World Cup 2026 country study guides—built for fast, distraction-free mobile access.
          </p>

          <form className="hero-search-bar" action="/opportunities" role="search" aria-label="Quick opportunity search">
            <Search size={19} />
            <input
              type="search"
              name="q"
              placeholder="Search “Ghana vs Croatia”, “Chevening”, “Remote”, or “Trainee”…"
              aria-label="Search opportunities by keyword"
            />
            <button type="submit" className="button button-red">
              Search <ArrowRight size={16} />
            </button>
          </form>

          <div className="hero-actions">
            <Link className="button button-dark" href="/opportunities">
              Browse all listings <ArrowUpRight size={17} />
            </Link>
            <Link className="button button-outline" href="/events">
              <CalendarDays size={16} /> Events & Courses
            </Link>
            <Link className="hero-story-link" href="/volunteer">
              <Heart size={15} /> Volunteer with us
            </Link>
          </div>

          <div className="hero-trust">
            <span><Check size={14} /> 100% free — no paywalls</span>
            <span><Check size={14} /> No account required</span>
            <span><Check size={14} /> Direct official links</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo-frame">
            {slides.map((item, index) => (
              <img
                key={item.image}
                src={item.image}
                alt={index === slide ? item.alt : ''}
                aria-hidden={index !== slide}
                className={index === slide ? 'active' : ''}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                loading={index === 0 ? 'eager' : 'lazy'}
                width={1200}
                height={675}
              />
            ))}
            <VideoTrigger videoId="find-your-next-step" className="hero-watch-video" label="Watch the 24-second getting-started guide">
              <span><Play size={18} fill="currentColor" /></span>
              <small>24s GUIDE</small>
            </VideoTrigger>
          </div>

          <div className="hero-discovery-note">
            <span className="discovery-note-icon"><GraduationCap size={24} strokeWidth={1.7} /></span>
            <div>
              <strong>{opportunityCount}<span> verified guides & roles</span></strong>
              <small>Updated with title-matched visuals & deadlines.</small>
            </div>
          </div>

          <div className="hero-photo-bottom">
            <div className="hero-community-inline">
              <div className="avatar-stack" aria-hidden="true">
                <img src="/images/team/solomon-aidoo.jpg" alt="" width={28} height={28} />
                <img src="/images/team/abigail-sackey.jpg" alt="" width={28} height={28} />
                <img src="/images/team/emmanuel-aidoo.jpg" alt="" width={28} height={28} />
              </div>
              <Link href="/about#team">Meet our 9-member Ghana team →</Link>
            </div>
            <div className="hero-photo-controls">
              <button type="button" onClick={() => setSlide((slide + slides.length - 1) % slides.length)} aria-label="Previous featured visual"><ChevronLeft size={16} /></button>
              <span aria-live="polite">0{slide + 1}<i> / 0{slides.length}</i></span>
              <button type="button" onClick={() => setSlide((slide + 1) % slides.length)} aria-label="Next featured visual"><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CategoryStrip() {
  const icons = [BriefcaseBusiness, GraduationCap, Globe2, Lightbulb, Sprout];
  return (
    <nav className="category-strip" aria-label="Explore by category">
      <div className="container">
        <div className="category-strip-inner">
          {categories.map((category, index) => {
            const Icon = icons[index];
            return (
              <Link className="category-tile" href={`/${category.slug}`} key={category.slug}>
                <span className={`category-icon ${category.color}`}>
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <span className="category-tile-copy">
                  <strong>{category.label}</strong>
                  <small>{category.short}</small>
                </span>
                <ArrowUpRight className="category-arrow" size={16} />
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
