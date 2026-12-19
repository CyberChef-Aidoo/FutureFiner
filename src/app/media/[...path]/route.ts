import { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

export function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  return params.then(({ path }) => {
    const title = (path.at(-1) || 'Future Finder')
      .replace(/\.jpg$/, '')
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, letter => letter.toUpperCase())
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
      <rect width="960" height="540" fill="#304d3b"/>
      <circle cx="760" cy="120" r="210" fill="#d66b55" opacity=".24"/>
      <circle cx="120" cy="500" r="250" fill="#97a789" opacity=".16"/>
      <rect x="58" y="58" width="844" height="424" rx="24" fill="#fffefa" fill-opacity=".08" stroke="#cbd5c1" stroke-opacity=".55" stroke-width="3"/>
      <circle cx="480" cy="238" r="74" fill="#fffefa"/>
      <polygon points="464,198 464,278 532,238" fill="#c85a48"/>
      <text x="480" y="382" fill="#fff9e9" font-family="Georgia,serif" font-size="38" text-anchor="middle">${title}</text>
      <text x="480" y="424" fill="#cbd5c1" font-family="Arial,sans-serif" font-size="18" text-anchor="middle" letter-spacing="3">FUTURE FINDER GUIDE</text>
    </svg>`;
    return new Response(svg, {
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  });
}
