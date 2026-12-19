import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { categories, isClosed } from './categories';
import { isWorldCupArticle, resolveArticleImage } from './article-images';
import type { Opportunity } from './types';

const editorial: Record<string, Partial<Pick<Opportunity, 'displayTitle' | 'organization' | 'mark' | 'kind' | 'image'>>> = {
  'gcb-bank-eaglet-management-trainee-programme-2026': { displayTitle: 'Eaglet Management Trainee Programme', organization: 'GCB Bank', mark: 'GCB', kind: 'Graduate programme' },
  'gates-foundation-ai-fellow-africa-2027': { displayTitle: 'AI Fellow, Africa Regional Offices', organization: 'Gates Foundation', mark: 'GF', kind: 'Fellowship' },
  'gates-foundation-global-vacancies-2026': { displayTitle: 'Global Careers at the Gates Foundation', organization: 'Gates Foundation', mark: 'GF', kind: 'Multiple roles' },
  'wacsi-next-generation-internship-programme-2027': { displayTitle: 'Next Generation Internship Programme', organization: 'West Africa Civil Society Institute', mark: 'WAC', kind: 'Internship' },
  'nestle-management-trainee-programme-2026': { displayTitle: 'Global Management Trainee Programme', organization: 'Nestlé', mark: 'NES', kind: 'Graduate programme' },
  'orange-inspire-creative-program-alx-2026': { displayTitle: 'Orange Inspire Creative Internship', organization: 'ALX Ghana · Fidelity Bank & UNESCO', mark: 'ALX', kind: 'Internship' },
  'keymik-virtual-assistant-remote-2026': { displayTitle: 'Virtual / Administrative Assistant', organization: 'KeyMik', mark: 'KM', kind: 'Remote role' },
  'epiroc-ghana-graduate-trainee-program-2026': { displayTitle: 'Ghana Graduate Trainee Programme', organization: 'Epiroc', mark: 'EP', kind: 'Graduate programme' },
  'anglogold-ashanti-underground-mine-geologist-sunrise-dam-2026': { organization: 'AngloGold Ashanti', mark: 'AGA' },
  'jd-link-oil-filling-station-manager-2026': { displayTitle: 'Filling Station Manager', organization: 'JD Link Oil Company', mark: 'JDL' },
  'academic-city-lecturer-business-admin-2026': { displayTitle: 'Lecturer, Business & Entrepreneurship', organization: 'Academic City University', mark: 'ACU' },
  'academic-city-lecturer-materials-science-2026': { displayTitle: 'Lecturer, Materials Science & Engineering', organization: 'Academic City University', mark: 'ACU' },
  'sciences-po-mastercard-foundation-scholars-program-2027': { displayTitle: 'Mastercard Foundation Scholars Program', organization: 'Sciences Po, Paris', mark: 'SP' },
  'clarendon-fund-oxford-2026': { displayTitle: 'Clarendon Fund Scholarship', organization: 'University of Oxford', mark: 'OXF' },
  'commonwealth-shared-scholarship-uk-2026': { displayTitle: 'Commonwealth Shared Scholarship', organization: 'Commonwealth Scholarship Commission', mark: 'CSC' },
  'getfund-local-scholarship-2026-2027': { displayTitle: 'GETFund Local Scholarship 2026/2027', organization: 'Ghana Education Trust Fund', mark: 'GET' },
  'daad-in-country-in-region-scholarships-ghana-2027': { displayTitle: 'DAAD In-Country / In-Region Scholarships', organization: 'German Academic Exchange Service', mark: 'DAAD' },
  'wageningen-africa-scholarship-programme-2027': { displayTitle: 'Africa Scholarship Programme 2027/2028', organization: 'Wageningen University', mark: 'WUR' },
  'daad-leadership-for-africa-scholarship-2027': { displayTitle: 'Leadership for Africa Scholarship 2027', organization: 'German Academic Exchange Service', mark: 'DAAD' },
  'united-diplomats-global-assembly-2027': { displayTitle: 'United Diplomats Global Assembly 2027', organization: 'United Diplomats', mark: 'UD' },
  'jlmcf-ghana-fellowship-2027': { displayTitle: 'Jim Leech Mastercard Foundation Fellowship', organization: 'Queen’s University', mark: 'JL' },
  'tony-elumelu-foundation-entrepreneurship-program-2027': { displayTitle: 'Tony Elumelu Entrepreneurship Program', organization: 'Tony Elumelu Foundation', mark: 'TEF' },
  'post-growth-incubator-2026': { displayTitle: 'Post Growth Incubator Programme', organization: 'Post Growth Institute', mark: 'PGI' },
  'world-cup-2026-ghana-vs-croatia-june27': { displayTitle: 'Ghana vs Croatia — European Scholarships & Jobs', organization: 'FIFA World Cup 2026 · Group L', mark: 'WC26', kind: 'Match & Opportunities' },
  'wc2026-ghana-vs-panama-june-17': { displayTitle: 'Ghana vs Panama — Careers in Football & Sport', organization: 'FIFA World Cup 2026 · Group L', mark: 'WC26', kind: 'Match & Careers' },
  'wc2026-england-vs-ghana-june-23': { displayTitle: 'England vs Ghana — UK Scholarships for Ghanaians', organization: 'FIFA World Cup 2026 · Group L', mark: 'WC26', kind: 'Match & Scholarships' },
  'wc2026-colombia-vs-ghana-july-04': { displayTitle: 'Colombia vs Ghana — Round of 32 Special Guide', organization: 'FIFA World Cup 2026 · Knockout', mark: 'WC26', kind: 'Match & Guide' },
};

function organizationFromTitle(title: string, category: string, isMatch: boolean) {
  if (isMatch) return 'FIFA World Cup 2026 · Special Guide';
  const known: [RegExp, string][] = [
    [/Sciences Po/i, 'Sciences Po'], [/Mastercard/i, 'Mastercard Foundation'], [/Clarendon|Oxford/i, 'University of Oxford'], [/Cambridge/i, 'University of Cambridge'],
    [/Commonwealth/i, 'Commonwealth Scholarship Commission'], [/DAAD/i, 'German Academic Exchange Service'], [/Erasmus/i, 'European Union'], [/ETH Zurich/i, 'ETH Zurich'],
    [/EPFL/i, 'EPFL Lausanne'], [/Imperial College/i, 'Imperial College London'], [/Warwick/i, 'University of Warwick'], [/Geneva/i, 'University of Geneva'],
    [/Heidelberg/i, 'Heidelberg University'], [/Humboldt/i, 'Humboldt Foundation'], [/Heinrich Böll/i, 'Heinrich Böll Foundation'], [/Swedish Institute/i, 'Swedish Institute'],
    [/Münich|Munich/i, 'TU Munich'], [/Chevening/i, 'UK Government'], [/ARES/i, 'ARES Belgium'], [/Eiffel/i, 'Campus France'],
    [/Türkiye|Turkiye/i, 'Türkiye Scholarships'], [/GETFund/i, 'Ghana Education Trust Fund'], [/Rhodes/i, 'Rhodes Trust'], [/Wageningen/i, 'Wageningen University'],
    [/Holland|Netherlands/i, 'Study in NL'], [/Finland|EDUFI/i, 'EDUFI Finland'], [/OeAD|Austria/i, 'OeAD Austria'],
    [/Mandela Washington/i, 'Young African Leaders Initiative'], [/Yale/i, 'Yale University'], [/IREX/i, 'IREX'], [/Google/i, 'Google'],
  ];
  const match = known.find(([pattern]) => pattern.test(title));
  if (match) return match[1];
  const at = title.match(/\sat\s(.+?)(?:\s[—–]|$)/i)?.[1];
  if (at && at.length < 100) return at.split(',')[0].trim();
  const second = title.split(' — ')[1];
  if (category === 'jobs' && second && !/^(fully|funded|open to|global|multiple|worldwide|for |\d|ghana|nigeria|accra|remote)/i.test(second)) return second.split(',')[0].split('(')[0].trim();
  if (category === 'scholarships') return title.split(' — ')[0].replace(/\s+(?:Scholarship|Scholarships|Fellowship|Programme|Program).*$/i, '').trim();
  return category === 'growth-mindset' ? 'Future Finder Editorial' : 'Verified Opportunity';
}

function readSource(): Opportunity[] {
  return categories.flatMap(({ slug: category }) => {
    const directory = path.join(process.cwd(), 'content', category);
    if (!fs.existsSync(directory)) return [];
    return fs.readdirSync(directory).filter(file => file.endsWith('.mdx')).map(file => {
      const { data, content } = matter(fs.readFileSync(path.join(directory, file), 'utf8'));
      const slug = file.replace(/\.mdx$/, '');
      const title = String(data.title || slug).replace(/^\[CLOSED\]\s*/i, '');
      const isMatch = isWorldCupArticle(slug, title);
      const organization = organizationFromTitle(title, category, isMatch);
      const displayTitle = title.split(/\s[—–]\s/)[0].replace(/\s*\([^)]*\)\s*$/, '');
      const kind = isMatch
        ? 'Match & Opportunities'
        : /internship|intern\b/i.test(title)
          ? 'Internship'
          : /trainee|graduate programme/i.test(title)
            ? 'Graduate programme'
            : /fellow/i.test(title)
              ? 'Fellowship'
              : category === 'jobs'
                ? 'Full-time'
                : /fully funded/i.test(title + ' ' + data.benefit)
                  ? 'Fully funded'
                  : category === 'growth-mindset'
                    ? 'Career & Growth'
                    : 'Open programme';

      const explicitImage = typeof data.coverImage === 'string' && data.coverImage
        ? data.coverImage
        : typeof data.thumbnail === 'string' && data.thumbnail
          ? data.thumbnail
          : undefined;
      const resolvedMedia = resolveArticleImage({ slug, title, category, explicitImage });

      return {
        slug,
        category,
        title,
        displayTitle,
        organization,
        mark: isMatch ? 'WC26' : organization.split(' ').slice(0, 2).map((word: string) => word[0]).join('').toUpperCase(),
        date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date || ''),
        deadline: data.deadline instanceof Date ? data.deadline.toISOString().slice(0, 10) : String(data.deadline || (isMatch ? 'Guide & scholarships' : 'Deadline not listed')),
        location: String(data.location || (isMatch ? 'USA / Canada / Mexico' : 'Online / Global')),
        benefit: String(data.benefit || (isMatch ? 'Match preview + curated scholarships & career paths' : 'See programme details')),
        applyUrl: typeof data.applyUrl === 'string' && /^https?:\/\//.test(data.applyUrl) ? data.applyUrl : '',
        excerpt: String(data.excerpt || ''),
        content,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        featured: Boolean(data.featured),
        expired: Boolean(data.expired) || /^\[CLOSED\]/i.test(String(data.title)),
        image: resolvedMedia.image,
        imageAlt: resolvedMedia.imageAlt,
        kind,
        isMatchPreview: isMatch,
        ...editorial[slug],
      };
    });
  });
}

let cachedSource: Opportunity[] | undefined;

function getSource(): Opportunity[] {
  if (process.env.NODE_ENV === 'development') return readSource();
  cachedSource ??= readSource();
  return cachedSource;
}

export async function getOpportunities(category?: string): Promise<Opportunity[]> {
  return getSource()
    .filter(item => !category || item.category === category)
    .map(item => ({ ...item, content: '' }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getOpportunity(slug: string): Promise<Opportunity | undefined> {
  return getSource().find(item => item.slug === slug);
}

export async function getWorldCupSpotlight(limit = 26): Promise<Opportunity[]> {
  const priority = [
    'world-cup-2026-ghana-vs-croatia-june27',
    'wc2026-england-vs-ghana-june-23',
    'wc2026-ghana-vs-panama-june-17',
    'wc2026-colombia-vs-ghana-july-04',
    'wc2026-france-vs-senegal-june-16',
    'wc2026-germany-vs-ivory-coast-june-20',
    'wc2026-argentina-vs-egypt-july-07',
    'wc2026-spain-vs-portugal-july-06',
    'wc2026-portugal-vs-dr-congo-june-17',
    'wc2026-scotland-vs-morocco-june-19',
  ];
  return getSource()
    .filter(item => item.isMatchPreview)
    .map(item => ({ ...item, content: '' }))
    .sort((a, b) => {
      const ai = priority.indexOf(a.slug);
      const bi = priority.indexOf(b.slug);
      return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi) || b.date.localeCompare(a.date);
    })
    .slice(0, limit);
}

export function selectFeatured(items: Opportunity[], category: string, limit = 3) {
  const priorities: Record<string, string[]> = {
    jobs: ['nestle-management-trainee-programme-2026', 'gates-foundation-global-vacancies-2026', 'orange-inspire-creative-program-alx-2026', 'gcb-bank-eaglet-management-trainee-programme-2026', 'gates-foundation-ai-fellow-africa-2027', 'wacsi-next-generation-internship-programme-2027'],
    scholarships: ['sciences-po-mastercard-foundation-scholars-program-2027', 'clarendon-fund-oxford-2026', 'commonwealth-shared-scholarship-uk-2026'],
    'growth-mindset': ['world-cup-2026-ghana-vs-croatia-june27', 'mandela-washington-fellowship-2027', 'yale-world-fellows-program-2027', 'how-to-write-scholarship-essay'],
  };
  return items.filter(item => item.category === category).sort((a, b) => {
    const closedDiff = Number(isClosed(a)) - Number(isClosed(b));
    if (closedDiff) return closedDiff;
    const order = priorities[category] || [];
    const ai = order.indexOf(a.slug);
    const bi = order.indexOf(b.slug);
    return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi) || b.date.localeCompare(a.date);
  }).slice(0, limit);
}
