'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, ChevronLeft, ChevronRight, GraduationCap, HeartHandshake, Play, Send, Sparkles } from 'lucide-react';
import { VideoTrigger } from './video-player';

const campaigns = [
  { id: 'career', label: 'Find your path', eyebrow: 'A LITTLE ACTION GOES A LONG WAY', title: 'Find your next', emphasis: 'big thing.', description: 'A new role, a fresh start, a chance to grow. Your next chapter could begin with one application.', action: 'Explore opportunities', href: '/opportunities', video: 'find-your-next-step', icon: BriefcaseBusiness, theme: 'coral' },
  { id: 'education', label: 'Fund your studies', eyebrow: 'DREAM BIG. GIVE YOURSELF A CHANCE.', title: 'Big ambitions deserve', emphasis: 'a little support.', description: 'Discover scholarship opportunities for the education—and the future—you have in mind.', action: 'Find a scholarship', href: '/scholarships', video: 'scholarship-first-steps', icon: GraduationCap, theme: 'sage' },
  { id: 'community', label: 'Make a difference', eyebrow: 'YOUR SKILLS. SOMEONE ELSE’S NEXT STEP.', title: 'You could be someone’s', emphasis: 'turning point.', description: 'Research it. Write it. Design it. Help more young people find a way forward, together.', action: 'Explore volunteer roles', href: '/volunteer', video: 'make-a-difference', icon: HeartHandshake, theme: 'sand' },
];

export function ActionBanners() {
  const [index, setIndex] = useState(0);
  const campaign = campaigns[index];
  const Icon = campaign.icon;
  return <section className="action-banner-section" aria-label="Actions for your next chapter" aria-roledescription="carousel"><div className="container"><div className={`action-banner action-banner-${campaign.theme}`}>
    <div className="action-banner-main"><div className="action-banner-symbol" aria-hidden="true"><Icon size={37} strokeWidth={1.25} /></div><div className="action-banner-copy" aria-live="polite" aria-atomic="true"><span className="eyebrow">{campaign.eyebrow}</span><h2>{campaign.title} <em>{campaign.emphasis}</em></h2><p>{campaign.description}</p></div><div className="action-banner-buttons"><Link href={campaign.href} className="button button-dark">{campaign.action}<ArrowUpRight size={17} /></Link><VideoTrigger videoId={campaign.video} className="action-banner-watch"><Play size={12} fill="currentColor" />Start with a 24-second guide</VideoTrigger></div></div>
    <div className="action-banner-bottom"><div className="action-banner-tabs" aria-label="Choose an action banner">{campaigns.map((item, position) => <button type="button" key={item.id} className={position === index ? 'active' : ''} onClick={() => setIndex(position)} aria-label={`Show ${item.label.toLowerCase()} banner`} aria-pressed={position === index}><span className="action-tab-dot" />{item.label}</button>)}</div><div className="action-banner-controls"><span aria-hidden="true">0{index + 1}<i> / 0{campaigns.length}</i></span><button type="button" onClick={() => setIndex((index + campaigns.length - 1) % campaigns.length)} aria-label="Previous action banner"><ChevronLeft size={16} /></button><button type="button" onClick={() => setIndex((index + 1) % campaigns.length)} aria-label="Next action banner"><ChevronRight size={16} /></button></div></div>
  </div></div></section>;
}

export function ShareOpportunityBanner() {
  return <section className="share-action-section" aria-labelledby="share-action-heading"><div className="container"><div className="share-action-banner"><div className="share-action-art" aria-hidden="true"><Send size={37} strokeWidth={1.25} /><Sparkles size={15} /></div><div className="share-action-copy"><span className="eyebrow">GOOD OPPORTUNITIES ARE BETTER SHARED</span><h2 id="share-action-heading">Found something worth <em>passing on?</em></h2><p>Your link could be someone’s next chapter. Help us put good opportunities in more hands.</p></div><Link href="/submit" className="button button-red">Share an opportunity <ArrowRight size={17} /></Link></div></div></section>;
}
