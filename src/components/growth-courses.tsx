'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Award, BookOpen, Clock, GraduationCap, Layers, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import {
  getSortedCourses,
  type CoursePlatformGroup,
  type CourseTopic,
  type VerifiedCourse,
} from '@/lib/courses';

export function CourseCard({ course }: { course: VerifiedCourse }) {
  const isFree = course.pricing === 'Free';
  const isHighlightedProvider =
    course.platformGroup === 'Generation Ghana' ||
    course.platformGroup === 'Cisco NetAcad & Cisco U.' ||
    course.platformGroup === 'One Million Coders & Ghana Telcos';

  return (
    <article className={`course-card${isFree ? ' is-free-course' : ' is-paid-course'}`}>
      <a
        href={course.url}
        target="_blank"
        rel="noopener noreferrer"
        className="course-card-media"
        aria-label={`Open ${course.title} on ${course.provider}`}
      >
        <img
          src={course.image}
          alt={course.imageAlt}
          loading="lazy"
          decoding="async"
          width={960}
          height={540}
        />
        <span className={`course-price-badge ${isFree ? 'free' : 'paid'}`}>
          {isFree ? 'FREE COURSE' : 'PAID / PRO CERT'}
        </span>
        <span className="course-level-badge">{course.level}</span>
      </a>

      <div className="course-card-body">
        <div className="course-provider-row">
          <span className={`course-provider-pill${isHighlightedProvider ? ' is-cisco' : ''}`}>
            {course.provider}
          </span>
          <span className="course-topic-label">{course.topic}</span>
        </div>

        <h3>
          <a href={course.url} target="_blank" rel="noopener noreferrer">
            {course.title}
          </a>
        </h3>

        <p className="course-desc">{course.description}</p>

        <div className="course-meta-grid">
          <span><Clock size={13} /> {course.duration}</span>
          <span><Award size={13} /> {course.credential}</span>
        </div>

        <div className="course-skills-row">
          {course.skills.map(skill => (
            <span key={skill} className="course-skill-chip">{skill}</span>
          ))}
        </div>

        <div className="course-card-footer">
          <span className={`course-cost-note ${isFree ? 'free' : 'paid'}`}>
            {course.costLabel}
          </span>
          <a
            href={course.url}
            target="_blank"
            rel="noopener noreferrer"
            className="course-enroll-link"
          >
            Start on platform <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}

const HOME_COURSE_TABS = [
  { id: 'generation-ghana', label: 'Generation Ghana' },
  { id: 'omcp-cisco', label: 'One Million Coders, MTN & Cisco' },
  { id: 'creative-marketing', label: 'Marketing, UI/UX & No-Code' },
  { id: 'free', label: 'All Free Digital Skills' },
  { id: 'paid', label: 'Paid & Pro Certs' },
] as const;

export function GrowthMindsetHomeSection() {
  const [tab, setTab] = useState<(typeof HOME_COURSE_TABS)[number]['id']>('generation-ghana');
  const courses = getSortedCourses();
  const freeCount = courses.filter(c => c.pricing === 'Free').length;
  const paidCount = courses.filter(c => c.pricing === 'Paid').length;
  const genGhanaCount = courses.filter(c => c.platformGroup === 'Generation Ghana').length;
  const omcpCiscoCount = courses.filter(
    c =>
      c.platformGroup === 'One Million Coders & Ghana Telcos' ||
      c.platformGroup === 'Cisco NetAcad & Cisco U.'
  ).length;
  const creativeMarketingCount = courses.filter(
    c =>
      c.topic === 'Digital Marketing & SEO' ||
      c.topic === 'UI/UX, Design & No-Code' ||
      c.topic === 'IT, CRM & Business Skills'
  ).length;

  const filtered =
    tab === 'generation-ghana'
      ? courses.filter(c => c.platformGroup === 'Generation Ghana')
      : tab === 'omcp-cisco'
        ? courses.filter(
            c =>
              c.platformGroup === 'One Million Coders & Ghana Telcos' ||
              c.platformGroup === 'Cisco NetAcad & Cisco U.'
          )
        : tab === 'creative-marketing'
          ? courses.filter(
              c =>
                c.topic === 'Digital Marketing & SEO' ||
                c.topic === 'UI/UX, Design & No-Code' ||
                c.topic === 'IT, CRM & Business Skills'
            )
          : tab === 'free'
            ? courses.filter(c => c.pricing === 'Free')
            : courses.filter(c => c.pricing === 'Paid');

  const visible = filtered.slice(0, 6);

  return (
    <section className="growth-courses-home section-space" id="growth-mindset" aria-labelledby="growth-home-heading">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><GraduationCap size={14} /> GROWTH MINDSET · {courses.length} DIGITAL SKILLS & BOOTCAMPS</span>
            <h2 id="growth-home-heading">Master coding, AI, cloud, data & digital marketing<span className="heading-dot">.</span></h2>
            <p>
              Explore {courses.length} verified Free ({freeCount}) and Paid ({paidCount}) programmes—led by <strong>Generation Ghana</strong>, <strong>One Million Coders</strong>, <strong>MTN Skills Academy</strong>, and <strong>Cisco NetAcad</strong>, alongside HubSpot, Canva, Google, Oracle, Salesforce, and ALX Africa.
            </p>
          </div>
          <Link href="/growth-mindset#online-courses" className="button button-dark section-link">
            Explore all {courses.length} digital skills <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="home-filter-row">
          <div className="home-tabs" role="group" aria-label="Filter featured digital skills">
            {HOME_COURSE_TABS.map(item => (
              <button
                key={item.id}
                type="button"
                className={tab === item.id ? 'active' : ''}
                aria-pressed={tab === item.id}
                onClick={() => setTab(item.id)}
              >
                {item.label}
                {item.id === 'generation-ghana'
                  ? ` (${genGhanaCount})`
                  : item.id === 'omcp-cisco'
                    ? ` (${omcpCiscoCount})`
                    : item.id === 'creative-marketing'
                      ? ` (${creativeMarketingCount})`
                      : item.id === 'free'
                        ? ` (${freeCount})`
                        : ` (${paidCount})`}
              </button>
            ))}
          </div>
          <Link href="/growth-mindset#growth-articles" className="text-link">
            Leadership fellowships & essay guides <ArrowRight size={14} />
          </Link>
        </div>

        <div className="card-grid">
          {visible.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="growth-home-banner">
          <div className="growth-home-banner-copy">
            <span className="eyebrow"><Sparkles size={13} /> 7 IN-DEMAND DIGITAL SKILL TRACKS</span>
            <h3>Code, design, market, automate, or defend—start at $0 today.</h3>
            <p>
              Filter across <strong>AI & Data</strong>, <strong>Cybersecurity</strong>, <strong>Networking & Cloud</strong>, <strong>Programming & Web</strong>, <strong>Digital Marketing & SEO</strong>, <strong>UI/UX & No-Code</strong>, and <strong>IT, CRM & Business Skills</strong>.
            </p>
          </div>
          <div className="growth-home-banner-actions">
            <Link href="/events?view=courses" className="button button-red">
              Open Events & Courses ({courses.length} Courses) <ArrowRight size={16} />
            </Link>
            <Link href="/growth-mindset#growth-articles" className="button button-outline">
              Read career & essay guides
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const PRICING_TABS = ['All Courses', 'Free Courses', 'Paid & Pro Certs'] as const;
const PLATFORM_FILTERS: ('All Platforms' | CoursePlatformGroup)[] = [
  'All Platforms',
  'Generation Ghana',
  'One Million Coders & Ghana Telcos',
  'Cisco NetAcad & Cisco U.',
  'Marketing, Design & No-Code',
  'Google, Skillshop & Coursera',
  'IBM, AWS, Microsoft & Oracle',
  'Harvard, GitHub, Kaggle & freeCodeCamp',
  'Salesforce Trailhead',
  'ALX Africa',
];
const TOPIC_FILTERS: ('All Topics' | CourseTopic)[] = [
  'All Topics',
  'AI & Data Science',
  'Cybersecurity',
  'Networking & Cloud',
  'Programming & Web',
  'Digital Marketing & SEO',
  'UI/UX, Design & No-Code',
  'IT, CRM & Business Skills',
];

export function GrowthCoursesCatalog({ embeddedInEventsHub = false }: { embeddedInEventsHub?: boolean }) {
  const [pricingTab, setPricingTab] = useState<(typeof PRICING_TABS)[number]>('All Courses');
  const [platform, setPlatform] = useState<'All Platforms' | CoursePlatformGroup>('All Platforms');
  const [topic, setTopic] = useState<'All Topics' | CourseTopic>('All Topics');
  const [query, setQuery] = useState('');

  const allCourses = getSortedCourses();
  const freeCount = allCourses.filter(c => c.pricing === 'Free').length;
  const paidCount = allCourses.filter(c => c.pricing === 'Paid').length;

  const matching = allCourses.filter(course => {
    const priceOk =
      pricingTab === 'All Courses'
        ? true
        : pricingTab === 'Free Courses'
          ? course.pricing === 'Free'
          : course.pricing === 'Paid';
    const platformOk = platform === 'All Platforms' || course.platformGroup === platform;
    const topicOk = topic === 'All Topics' || course.topic === topic;
    const q = query.trim().toLowerCase();
    const textOk =
      !q ||
      `${course.title} ${course.provider} ${course.platformGroup} ${course.topic} ${course.duration} ${course.level} ${course.costLabel} ${course.credential} ${course.description} ${course.skills.join(' ')}`
        .toLowerCase()
        .includes(q);
    return priceOk && platformOk && topicOk && textOk;
  });

  function resetAll() {
    setPricingTab('All Courses');
    setPlatform('All Platforms');
    setTopic('All Topics');
    setQuery('');
  }

  const hasActiveFilter =
    pricingTab !== 'All Courses' || platform !== 'All Platforms' || topic !== 'All Topics' || Boolean(query.trim());

  return (
    <section
      className={`growth-catalog-section${embeddedInEventsHub ? ' embedded-courses-catalog' : ' section-space'}`}
      id="online-courses"
      aria-labelledby="online-courses-heading"
    >
      <div className={embeddedInEventsHub ? undefined : 'container'}>
        <div className="section-heading">
          <div>
            <span className="eyebrow"><ShieldCheck size={14} /> {allCourses.length} VERIFIED DIGITAL SKILLS · 7 SKILL TRACKS</span>
            <h2 id="online-courses-heading">Digital Skills, Generation Ghana & Certifications<span className="heading-dot">.</span></h2>
            <p>
              {allCourses.length} verified Free ({freeCount}) and Paid ({paidCount}) digital skills programmes—led by <strong>Generation Ghana</strong>, <strong>One Million Coders</strong>, <strong>MTN Skills Academy</strong>, and <strong>Cisco NetAcad</strong>, plus HubSpot, Canva, Google, Oracle, Salesforce, GitHub, Kaggle, and ALX Africa.
            </p>
          </div>
          {!embeddedInEventsHub && (
            <a href="#growth-articles" className="button button-outline section-link">
              Jump to fellowships & guides <ArrowRight size={15} />
            </a>
          )}
        </div>

        <div className="courses-filter-panel">
          <div className="category-filter-pills" role="group" aria-label="Filter courses by price">
            {PRICING_TABS.map(label => {
              const count =
                label === 'All Courses' ? allCourses.length : label === 'Free Courses' ? freeCount : paidCount;
              return (
                <button
                  key={label}
                  type="button"
                  className={pricingTab === label ? 'active' : ''}
                  aria-pressed={pricingTab === label}
                  onClick={() => setPricingTab(label)}
                >
                  {label} ({count})
                </button>
              );
            })}
          </div>

          <div className="category-filter-pills skill-track-pills" role="group" aria-label="Quick filter by digital skill track">
            {TOPIC_FILTERS.map(t => (
              <button
                key={t}
                type="button"
                className={topic === t ? 'active' : ''}
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="courses-controls-grid">
            <div className="courses-search-box">
              <Search size={18} />
              <input
                type="search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search Generation Ghana, One Million Coders, Cisco, AWS, Data Analyst, Figma…"
                aria-label="Search verified online courses"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear course search">
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="courses-select-box">
              <label htmlFor="course-platform-select"><Layers size={12} /> Platform / Academy</label>
              <select
                id="course-platform-select"
                value={platform}
                onChange={e => setPlatform(e.target.value as 'All Platforms' | CoursePlatformGroup)}
              >
                {PLATFORM_FILTERS.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="courses-select-box">
              <label htmlFor="course-topic-select"><BookOpen size={12} /> Digital Skill Track</label>
              <select
                id="course-topic-select"
                value={topic}
                onChange={e => setTopic(e.target.value as 'All Topics' | CourseTopic)}
              >
                {TOPIC_FILTERS.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="browse-toolbar events-count-bar">
          <p>
            Showing <strong>{matching.length}</strong> verified digital skills {matching.length === 1 ? 'programme' : 'programmes'}
            {hasActiveFilter && (
              <button type="button" className="reset-filters" onClick={resetAll}>
                Reset filters <X size={12} />
              </button>
            )}
          </p>
          <span><ShieldCheck size={14} /> Official provider links · Free digital skills listed first</span>
        </div>

        {matching.length > 0 ? (
          <div className="card-grid">
            {matching.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="empty-state browser-empty">
            <span className="empty-icon"><Search size={28} /></span>
            <h2>No courses match that filter</h2>
            <p>Try searching for “Canva”, “SEO”, “Figma”, “Cisco”, “MTN”, “Python”, or reset your filters.</p>
            <button type="button" className="button button-red" onClick={resetAll}>
              Show all {allCourses.length} courses <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
