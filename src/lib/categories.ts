export const categories = [
  { slug: 'jobs', label: 'Jobs & internships', navLabel: 'Jobs', short: 'Build your career', description: 'Your next career move starts here. Explore jobs, graduate programmes, and internships across Africa and beyond.', color: 'blue', icon: 'briefcase' },
  { slug: 'scholarships', label: 'Scholarships', navLabel: 'Scholarships', short: 'Fund your education', description: 'Big dreams deserve a little support. Find fully funded and partial scholarships for your next chapter.', color: 'green', icon: 'graduation' },
  { slug: 'study-abroad', label: 'Study abroad', navLabel: 'Study Abroad', short: 'Expand your horizons', description: 'A world of learning is waiting. Discover international study programmes, exchanges, and university opportunities.', color: 'purple', icon: 'globe' },
  { slug: 'entrepreneurship', label: 'Entrepreneurship', navLabel: 'Entrepreneurship', short: 'Bring your ideas to life', description: 'Turn your big idea into something real. Explore funding, accelerators, and fellowships for African entrepreneurs.', color: 'orange', icon: 'lightbulb' },
  { slug: 'growth-mindset', label: 'Growth mindset & courses', navLabel: 'Growth Mindset', short: 'Generation Ghana & Cisco', description: 'Build job-ready skills with 54 verified Free & Paid courses from Generation Ghana, One Million Coders, Cisco Networking Academy (NetAcad), Google, IBM, AWS, Microsoft, Harvard CS50, and ALX Africa—plus leadership fellowships and career guides.', color: 'pink', icon: 'sprout' },
] as const;

export function getCategory(slug: string) { return categories.find(category => category.slug === slug); }

export function parseCalendarDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? date : null;
}

export function deadlineDays(deadline: string, now = new Date()): number | null {
  const date = parseCalendarDate(deadline);
  if (!date || !Number.isFinite(now.getTime())) return null;
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.round((date.getTime() - today) / 86_400_000);
}

type DeadlineListing = { expired: boolean; deadline: string };

export function isClosed(opportunity: DeadlineListing, now = new Date()) {
  if (opportunity.expired) return true;
  const days = deadlineDays(opportunity.deadline, now);
  return days !== null && days < 0;
}

export function isClosingSoon(opportunity: DeadlineListing, now = new Date(), withinDays = 14) {
  const days = deadlineDays(opportunity.deadline, now);
  return !opportunity.expired && days !== null && days >= 0 && days <= withinDays;
}

export function applicationStatus(opportunity: DeadlineListing, now = new Date()) {
  const days = deadlineDays(opportunity.deadline, now);
  if (isClosed(opportunity, now)) return { state: 'closed', label: 'Applications closed', days };
  if (days === 0) return { state: 'closing-soon', label: 'Deadline today', days };
  if (days === 1) return { state: 'closing-soon', label: 'Deadline tomorrow', days };
  if (days !== null && days <= 14) return { state: 'closing-soon', label: `Deadline in ${days} days`, days };
  if (days !== null) return { state: 'upcoming', label: 'Deadline ahead', days };
  if (/rolling|ongoing|open until filled/i.test(opportunity.deadline)) return { state: 'rolling', label: 'Rolling · check source', days };
  return { state: 'unconfirmed', label: 'Check availability', days };
}

export function formatDeadline(deadline: string) {
  const date = parseCalendarDate(deadline);
  if (!date) return deadline || 'Deadline not listed';
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export function shortLocation(location: string) {
  if (/remote|online/i.test(location)) return 'Remote · Worldwide';
  if (/ghana/i.test(location)) return /accra/i.test(location) ? 'Accra, Ghana' : 'Ghana';
  if (location.length > 40) return /africa/i.test(location) ? 'Across Africa' : 'Multiple locations';
  return location;
}
