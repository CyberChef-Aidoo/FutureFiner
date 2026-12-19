import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ChevronRight, Heart, HeartHandshake, Plus, Sparkles } from 'lucide-react';
import { getVolunteerRole } from '@/lib/community';
import { VolunteerExperience } from '@/components/volunteer-experience';
import { VideoCallout } from '@/components/video-sections';
import { contactEmail } from '@/lib/contact';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Volunteer with us — Make a difference', description: 'Volunteer with Future Finder in research, writing, social media, graphics design, web development, or community moderation. Help African youth discover their next opportunity.' };

const questions = [
  { question: 'What kind of experience do I need?', answer: 'Tell us about the experience relevant to the role you like. That can include personal projects, student activities, community work, or professional experience. The team reviews enquiries individually; an application does not guarantee a place.' },
  { question: 'How much time would I need to give?', answer: 'Share the availability that feels realistic for you in the form. The exact responsibilities, schedule, and commitment should be agreed directly with the team before you begin.' },
  { question: 'Do I need to be based in Ghana?', answer: 'Future Finder is operated from Ghana, but you can tell the team where you are based in your application. Ask about the location or remote arrangements available for your preferred role rather than assuming a specific setup.' },
  { question: 'Is volunteering a paid opportunity?', answer: 'These are volunteer roles, not paid employment vacancies. Discuss the role, responsibilities, and any expenses or support with the team before making a commitment. You can explore paid career opportunities in our jobs section.' },
  { question: 'What happens when I prepare my application?', answer: 'The website creates an email draft for you to review. It does not automatically send or store your application. Open the draft in your own email app and send it to the team, or use the copy option. The team can then respond to the email address you provide.' },
];

export default async function VolunteerPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const requestedRole = Array.isArray(query.role) ? query.role[0] : query.role || '';
  const initialRole = getVolunteerRole(requestedRole)?.id || '';
  return <>
    <section className="story-hero volunteer-hero"><div className="container"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight /><span aria-current="page">Volunteer with us</span></nav><div className="story-hero-grid"><div className="story-hero-copy"><span className="eyebrow"><Heart size={13} /> VOLUNTEER WITH FUTURE FINDER</span><h1>Your skills.<br /><em>Someone’s next step.</em></h1><p>A little research. A thoughtful story. A welcoming conversation. Your time and talents can help more young people find a world of possibility.</p><div className="inline-actions"><a className="button button-red" href="#volunteer-roles">Find your role <ArrowDown size={17} /></a><a className="text-link" href="#volunteer-application">Ready to help? Apply <ArrowRight size={16} /></a></div><div className="volunteer-hero-facts"><span><HeartHandshake size={16} /> Purpose-driven work</span><span><Sparkles size={16} /> Six ways to contribute</span></div></div><div className="story-hero-visual"><img src="/images/community-team.jpg" alt="Illustrative photograph of a team collaborating and sharing ideas" fetchPriority="high" /><span className="story-photo-caption"><Heart size={16} />Good things happen when we show up.</span></div></div></div></section>
    <VideoCallout videoId="make-a-difference" title="Before you give your time, find your why." description="Take 24 seconds to think about your interests, availability, and the contribution that feels right for you." />
    <VolunteerExperience initialRole={initialRole} />
    <section className="volunteer-faq section-space"><div className="container faq-grid"><div><span className="eyebrow">A FEW THINGS YOU MIGHT BE WONDERING</span><h2>Big heart.<br /><em>A few questions?</em></h2><p>We’re glad you’re thinking about joining us. If something isn’t covered here, just ask.</p><a className="text-link" href={`mailto:${contactEmail}`}>Let’s talk <ArrowUpRightIcon /></a></div><div className="faq-list">{questions.map(item => <details key={item.question}><summary>{item.question}<Plus size={18} /></summary><p>{item.answer}</p></details>)}</div></div></section>
    <section className="volunteer-closing"><div className="container"><span>Not ready to volunteer? There’s still a place for you here.</span><Link href="/opportunities">Find your next opportunity <ArrowRight size={17} /></Link></div></section>
  </>;
}

function ArrowUpRightIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>; }
