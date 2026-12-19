export type SeasonId = 'festive-holiday' | 'new-year-kickoff' | 'ghana-heritage' | 'world-cup-summer';

export type SeasonalCampaign = {
  id: SeasonId;
  badge: string;
  ribbonText: string;
  headline: string;
  highlight: string;
  message: string;
  flyer: string;
  flyerAlt: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  theme: 'festive-emerald' | 'midnight-gold' | 'ghana-gold' | 'worldcup-pitch';
  shareMessage: string;
  dateWindowLabel: string;
};

/**
 * Optional manual pin: set to a SeasonId (e.g. 'festive-holiday') to force a campaign
 * regardless of today's date, or leave `null` for automatic calendar detection.
 */
export const ACTIVE_SEASON_OVERRIDE: SeasonId | null = null;

export const SEASONAL_CAMPAIGNS: SeasonalCampaign[] = [
  {
    id: 'festive-holiday',
    badge: 'FESTIVE SEASON',
    ribbonText: 'Season’s Greetings from Future Finder! Explore open 2027 scholarships & New Year cohorts.',
    headline: 'Season’s Greetings &',
    highlight: 'Happy Holidays.',
    message:
      'Thank you for dreaming, learning, and growing with our community this year. Celebrate the festive season—and step into the New Year ready with verified Q1 scholarships, fellowships, and global summits.',
    flyer: '/images/seasonal/festive-season-flyer.jpg',
    flyerAlt: 'Future Finder Festive Edition flyer wishing Season’s Greetings and a Prosperous New Year',
    ctaLabel: 'Explore 2027 scholarships',
    ctaHref: '/scholarships',
    secondaryLabel: 'Events & Courses',
    secondaryHref: '/events',
    theme: 'festive-emerald',
    shareMessage: 'Season’s Greetings from Future Finder! Explore verified 2027 scholarships, jobs & youth summits for the New Year:',
    dateWindowLabel: 'Active Nov 25 – Dec 31',
  },
  {
    id: 'new-year-kickoff',
    badge: 'NEW YEAR KICKOFF',
    ribbonText: 'Happy New Year! Start strong with Q1 scholarship clinics & $5,000 TEF seed funding.',
    headline: 'New Year.',
    highlight: 'New Horizons.',
    message:
      'Welcome to a brand-new chapter. Build your shortlist early, download deadline calendar reminders, and prepare standout applications for January and February global deadlines.',
    flyer: '/images/seasonal/new-year-kickoff-flyer.jpg',
    flyerAlt: 'Future Finder New Year Kickoff flyer — New Year, New Horizons',
    ctaLabel: 'Start your shortlist',
    ctaHref: '/opportunities',
    secondaryLabel: 'Closing within 14 days',
    secondaryHref: '/opportunities?closing=14',
    theme: 'midnight-gold',
    shareMessage: 'Happy New Year! Kick off your goals with verified scholarships, jobs & startup grants on Future Finder:',
    dateWindowLabel: 'Active Jan 1 – Jan 31',
  },
  {
    id: 'ghana-heritage',
    badge: 'GHANA HERITAGE MONTH',
    ribbonText: 'Celebrating Ghana Heritage Month — local & global opportunities for Ghanaian youth.',
    headline: 'Celebrating Ghanaian',
    highlight: 'Youth Excellence.',
    message:
      'This March, we celebrate Ghanaian heritage, innovation, and ambition—highlighting graduate trainee roles across Ghana alongside international scholarships open to Ghanaians.',
    flyer: '/images/seasonal/ghana-heritage-flyer.jpg',
    flyerAlt: 'Future Finder Ghana Heritage Month & Youth Excellence flyer',
    ctaLabel: 'Browse Ghana opportunities',
    ctaHref: '/opportunities?q=Ghana',
    secondaryLabel: 'Meet our Ghana team',
    secondaryHref: '/about#team',
    theme: 'ghana-gold',
    shareMessage: 'Happy Ghana Heritage Month! Discover verified local & international opportunities on Future Finder:',
    dateWindowLabel: 'Active Mar 1 – Mar 31',
  },
  {
    id: 'world-cup-summer',
    badge: 'WORLD CUP ’26 SEASON',
    ribbonText: 'World Cup 2026 Season is here! Rep Ghana & unlock scholarships in every competing country.',
    headline: 'Tournament Fever.',
    highlight: 'Global Pathways.',
    message:
      'Back the Black Stars on the world stage while exploring fully funded European, UK, Americas, and sports-industry career pathways across all 26 match guides.',
    flyer: '/images/matches/world-cup-2026-ghana-vs-croatia-june27.jpg',
    flyerAlt: 'Croatia vs Ghana World Cup 2026 match & scholarship poster',
    ctaLabel: 'Open World Cup ’26 hub',
    ctaHref: '/world-cup',
    secondaryLabel: 'Ghana vs Croatia guide',
    secondaryHref: '/growth-mindset/world-cup-2026-ghana-vs-croatia-june27',
    theme: 'worldcup-pitch',
    shareMessage: 'Rep your side this World Cup 2026! Explore all 26 match & scholarship guides on Future Finder:',
    dateWindowLabel: 'Active Jun 1 – Jul 25',
  },
];

export function getSeasonById(id: string | null | undefined): SeasonalCampaign | undefined {
  return SEASONAL_CAMPAIGNS.find(season => season.id === id);
}

/**
 * Automatically resolves the active seasonal campaign from the calendar date
 * (or returns the manual override if set). Returns `null` during standard non-seasonal weeks.
 */
export function getActiveSeason(now = new Date()): SeasonalCampaign | null {
  const envOverride = process.env.NEXT_PUBLIC_SEASON_OVERRIDE;
  if (envOverride) {
    const found = getSeasonById(envOverride);
    if (found) return found;
  }
  if (ACTIVE_SEASON_OVERRIDE) {
    return getSeasonById(ACTIVE_SEASON_OVERRIDE) ?? null;
  }

  const month = now.getUTCMonth() + 1; // 1..12
  const day = now.getUTCDate();

  // Festive Holiday Season: Nov 25 – Dec 31
  if ((month === 11 && day >= 25) || month === 12) {
    return getSeasonById('festive-holiday') ?? null;
  }
  // New Year Kickoff: Jan 1 – Jan 31
  if (month === 1) {
    return getSeasonById('new-year-kickoff') ?? null;
  }
  // Ghana Heritage & Independence Month: Mar 1 – Mar 31
  if (month === 3) {
    return getSeasonById('ghana-heritage') ?? null;
  }
  // World Cup 2026 Tournament Window: Jun 1 – Jul 25
  if (month === 6 || (month === 7 && day <= 25)) {
    return getSeasonById('world-cup-summer') ?? null;
  }

  return null;
}
