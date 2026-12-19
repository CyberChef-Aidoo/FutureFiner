import Link from 'next/link';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { formatDeadline, isClosingSoon } from '@/lib/categories';
import type { Opportunity } from '@/lib/types';

export function DeadlineWatch({ items }: { items: Opportunity[] }) {
  const now = new Date();
  const soon = items.filter(item => isClosingSoon(item, now)).sort((a, b) => a.deadline.localeCompare(b.deadline));
  return <section className="deadline-watch-section" aria-label="Deadline watch"><div className="container"><div className="deadline-watch"><span className="deadline-watch-icon"><CalendarDays size={22} strokeWidth={1.5} /></span><div><h2>{soon.length ? <><strong>{soon.length}</strong> listed {soon.length === 1 ? 'deadline' : 'deadlines'} within 14 days.</> : 'A small plan can go a long way.'}</h2><p>{soon.length ? `Nearest listed date: ${formatDeadline(soon[0].deadline)}. Confirm current availability with the provider.` : 'Save a few opportunities and use a private checklist to plan your next application.'}</p></div><Link href={soon.length ? '/opportunities?closing=14' : '/saved'}>{soon.length ? 'Explore closing dates' : 'Open your shortlist'}<ArrowRight size={15} /></Link></div></div></section>;
}
