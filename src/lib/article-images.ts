const MATCH_SLUGS = new Set([
  'world-cup-2026-ghana-vs-croatia-june27',
  'wc2026-ghana-vs-panama-june-17',
  'wc2026-england-vs-ghana-june-23',
  'wc2026-colombia-vs-ghana-july-04',
  'wc2026-england-vs-croatia-june-17',
  'wc2026-argentina-vs-algeria-june-16',
  'wc2026-argentina-vs-cape-verde-july-03',
  'wc2026-argentina-vs-egypt-july-07',
  'wc2026-belgium-vs-iran-june-21',
  'wc2026-brazil-vs-haiti-june-19',
  'wc2026-canada-vs-qatar-june-18',
  'wc2026-czechia-vs-south-africa-june-18',
  'wc2026-ecuador-vs-curacao-june-20',
  'wc2026-france-vs-senegal-june-16',
  'wc2026-germany-vs-ivory-coast-june-20',
  'wc2026-mexico-vs-south-korea-june-18',
  'wc2026-netherlands-vs-sweden-june-20',
  'wc2026-new-zealand-vs-egypt-june-21',
  'wc2026-portugal-vs-dr-congo-june-17',
  'wc2026-scotland-vs-morocco-june-19',
  'wc2026-spain-vs-portugal-july-06',
  'wc2026-spain-vs-saudi-arabia-june-21',
  'wc2026-switzerland-vs-bosnia-june-18',
  'wc2026-turkey-vs-paraguay-june-19',
  'wc2026-uruguay-vs-cape-verde-june-21',
  'wc2026-usa-vs-australia-june-19',
]);

export function isWorldCupArticle(slug: string, title = ''): boolean {
  return MATCH_SLUGS.has(slug) || (/world cup 2026/i.test(title) && /\bvs\b/i.test(title));
}

export function resolveArticleImage(params: {
  slug: string;
  title: string;
  category: string;
  explicitImage?: string;
}): { image: string; imageAlt: string } {
  const { slug, title, category, explicitImage } = params;
  const cleanTitle = title.replace(/^\[CLOSED\]\s*/i, '').trim();

  if (explicitImage && explicitImage.startsWith('/')) {
    return {
      image: explicitImage,
      imageAlt: `Official programme visual for ${cleanTitle}`,
    };
  }

  if (MATCH_SLUGS.has(slug)) {
    const matchup = cleanTitle.split(/[—–:|]/)[0].trim();
    return {
      image: `/images/matches/${slug}.jpg`,
      imageAlt: `${matchup} — World Cup 2026 hexagonal flag crest match artwork`,
    };
  }

  return {
    image: `/images/opportunities/${category}-${slug}.jpg`,
    imageAlt: `Featured cover banner for ${cleanTitle}`,
  };
}
