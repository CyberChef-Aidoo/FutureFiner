import type { Metadata } from 'next';
import { GraduationCap } from 'lucide-react';
import { PageHeading } from '@/components/page-heading';
import { EventsHub, type EventFilterTab, type EventsAndCoursesView } from '@/components/events-section';
import { Newsletter } from '@/components/newsletter';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Events & Courses — Tech Wrap, Generation Ghana, One Million Coders & Cisco NetAcad',
  description:
    'Explore 40 real upcoming events (including Tech Wrap Up 2.0 in Accra) and 54 verified Free & Paid digital skills courses from Generation Ghana, One Million Coders, Cisco NetAcad, Google, and more.',
  openGraph: {
    title: 'Events & Courses Center | Future Finder',
    description:
      'Free & flagship tech events (Tech Wrap Up 2.0, AMLD Africa, Ghana AI Summit) plus One Million Coders & Cisco NetAcad online courses.',
    type: 'website',
    images: [{ url: '/images/events/tech-wrap-up-accra-2026.jpg', width: 960, height: 540, alt: 'Future Finder Events & Courses Center' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Events & Courses Center | Future Finder',
    description: 'Verified Ghana & global tech events, Tech Wrap Up 2.0, One Million Coders, and Cisco NetAcad courses.',
    images: ['/images/events/tech-wrap-up-accra-2026.jpg'],
  },
};

export default async function EventsAndCoursesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const cat = Array.isArray(params.category) ? params.category[0] : params.category;
  const rawView = Array.isArray(params.view) ? params.view[0] : params.view;

  const initialView: EventsAndCoursesView =
    rawView === 'courses' ? 'courses' : rawView === 'events' ? 'events' : 'both';

  const initialTab: EventFilterTab =
    cat === 'tech'
      ? 'Tech & AI'
      : cat === 'ghana'
        ? 'Ghana'
        : cat === 'free'
          ? 'Free Events'
          : cat === 'founder'
            ? 'Founder & Venture'
            : cat === 'youth'
              ? 'Youth & Leadership'
              : 'All Events';

  return (
    <>
      <PageHeading
        title="Events & Courses Center"
        label="Events & Courses"
        eyebrow="FREE FIRST · TECH WRAP · GENERATION GHANA · ONE MILLION CODERS · CISCO"
        description="Discover 40 real upcoming events—led by Tech Wrap Up 2.0 in Accra—alongside 54 verified Free & Paid digital skills courses from Generation Ghana, One Million Coders, MTN Skills Academy, Cisco NetAcad, HubSpot, Canva, Google, Oracle, and Salesforce."
        icon={<GraduationCap />}
        color="blue"
      />
      <EventsHub key={`${initialView}-${initialTab}`} initialTab={initialTab} initialView={initialView} />
      <Newsletter />
    </>
  );
}
