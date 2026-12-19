import { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  return params.then(({ path }) => {
    const fileName = path.at(-1)?.replace(/\.(jpg|jpeg|png|webp)$/i, '') || 'future-finder';
    const folder = path[0] || '';
    const label = folder === 'team'
      ? 'Future Finder Team'
      : folder === 'matches'
        ? 'World Cup 2026'
        : folder === 'events'
          ? 'Events'
          : folder === 'courses'
            ? 'Courses'
            : folder === 'seasonal'
              ? 'Future Finder'
              : 'Opportunity';
    const title = escapeXml(label);
    const subtitle = escapeXml(fileName.replace(/[-_]/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase()));

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#e9eddf"/>
          <stop offset="1" stop-color="#f7efdf"/>
        </linearGradient>
        <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="3" cx2="3" cy="3" r="2" fill="#9cab91" opacity=".28"/>
        </pattern>
      </defs>
      <rect width="1200" height="675" fill="url(#bg)"/>
      <rect width="1200" height="675" fill="url(#dots)"/>
      <circle cx="1040" cy="105" r="190" fill="#d66b55" opacity=".12"/>
      <circle cx="175" cy="610" r="230" fill="#54755b" opacity=".10"/>
      <rect x="62" y="62" width="1076" height="551" rx="28" fill="#fffefa" fill-opacity=".82" stroke="#d8ddce" stroke-width="3"/>
      <rect x="108" y="112" width="9" height="70" rx="4.5" fill="#c85a48"/>
      <text x="145" y="145" fill="#4f6652" font-family="Georgia,serif" font-size="34" font-weight="700">${title}</text>
      <text x="145" y="186" fill="#7f8975" font-family="Arial,sans-serif" font-size="20" letter-spacing="3">FUTURE FINDER</text>
      <text x="108" y="420" fill="#334b39" font-family="Georgia,serif" font-size="54" font-weight="700">${subtitle}</text>
      <text x="108" y="476" fill="#7d8874" font-family="Arial,sans-serif" font-size="24">Verified opportunities for African youth</text>
      <rect x="108" y="528" width="210" height="8" rx="4" fill="#c85a48"/>
    </svg>`;

    return new Response(svg, {
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  });
}
