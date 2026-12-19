import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Trophy } from 'lucide-react';
import { getWorldCupSpotlight } from '@/lib/content';
import { WorldCupDirectory } from '@/components/world-cup-section';
import { Newsletter } from '@/components/newsletter';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'World Cup 2026 Match & Scholarship Guides',
  description: 'All 26 FIFA World Cup 2026 match previews featuring custom hexagonal embroidered flag-crest posters paired with European, UK, Americas, and African scholarships.',
  openGraph: {
    title: 'World Cup 2026 Match & Scholarship Guides | Future Finder',
    description: 'Rep your side and explore real scholarships, study routes, and sports career paths across all 26 World Cup 2026 match guides.',
    type: 'website',
    images: [{ url: '/images/matches/world-cup-2026-ghana-vs-croatia-june27.jpg', width: 1200, height: 675, alt: 'Croatia vs Ghana World Cup 2026 Match & Scholarships Guide' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'World Cup 2026 Match & Scholarship Guides | Future Finder',
    description: 'Rep your side and explore real scholarships across all 26 World Cup 2026 match guides.',
    images: ['/images/matches/world-cup-2026-ghana-vs-croatia-june27.jpg'],
  },
};

export default async function WorldCupPage() {
  const matches = await getWorldCupSpotlight(26);

  return (
    <>
      <section className="wc-page-hero">
        <div className="container">
          <nav className="breadcrumb wc-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight />
            <span aria-current="page">World Cup 2026</span>
          </nav>
          <span className="eyebrow wc-eyebrow"><Trophy size={14} /> 26 MATCH & OPPORTUNITY GUIDES</span>
          <h1>World Cup 2026 × Global Scholarships<span className="heading-dot">.</span></h1>
          <p>
            Every match tells a bigger story. Back Ghana and Africa’s contenders while exploring fully funded scholarships, university routes, and sports industry careers in each competing nation.
          </p>
        </div>
      </section>
      <WorldCupDirectory matches={matches} />
      <Newsletter />
    </>
  );
}
