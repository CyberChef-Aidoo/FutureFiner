import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve('public/images/seasonal');
fs.mkdirSync(OUT_DIR, { recursive: true });

const userFontDir = path.join(os.homedir(), '.local/share/fonts');
fs.mkdirSync(userFontDir, { recursive: true });
for (const fontFile of ['Anton-Regular.ttf', 'DelaGothicOne-Regular.ttf']) {
  const src = path.resolve('scripts/fonts', fontFile);
  const dst = path.join(userFontDir, fontFile);
  if (fs.existsSync(src) && !fs.existsSync(dst)) {
    fs.copyFileSync(src, dst);
  }
}

function starPolygon(cx, cy, points, outerR, innerR, rotDeg = -90) {
  const pts = [];
  const step = Math.PI / points;
  const start = (rotDeg * Math.PI) / 180;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = start + i * step;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(' ');
}

function sparkle4(cx, cy, r) {
  return starPolygon(cx, cy, 4, r, r * 0.24, -90);
}

// 1. Festive Holiday & New Year Flyer (Dec 1 – Jan 15)
function buildFestiveHolidaySvg() {
  const bokeh = [
    [130, 120, 42, 0.14], [240, 540, 64, 0.10], [1060, 130, 56, 0.14],
    [1010, 520, 74, 0.11], [890, 95, 24, 0.20], [320, 95, 18, 0.22],
    [165, 360, 26, 0.16], [1095, 350, 30, 0.18],
  ]
    .map(([x, y, r, op]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FDE68A" opacity="${op}"/>`)
    .join('\n');

  const sparkles = [
    [185, 155, 22], [1015, 165, 26], [140, 490, 18], [1055, 475, 20],
    [430, 125, 13], [775, 130, 14], [290, 565, 12], [915, 560, 14],
  ]
    .map(([x, y, r]) => `<polygon points="${sparkle4(x, y, r)}" fill="#FEF08A"/>`)
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
    <defs>
      <radialGradient id="festiveBg" cx="50%" cy="42%" r="72%">
        <stop offset="0%" stop-color="#144336"/>
        <stop offset="55%" stop-color="#0B2922"/>
        <stop offset="100%" stop-color="#061512"/>
      </radialGradient>
      <linearGradient id="crimsonRibbon" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#DC2626"/>
        <stop offset="50%" stop-color="#B91C1C"/>
        <stop offset="100%" stop-color="#7F1D1D"/>
      </linearGradient>
      <linearGradient id="goldFoil" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFBEB"/>
        <stop offset="30%" stop-color="#FDE047"/>
        <stop offset="65%" stop-color="#D97706"/>
        <stop offset="100%" stop-color="#FEF08A"/>
      </linearGradient>
      <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="24"/>
      </filter>
    </defs>

    <!-- Rich emerald-pine & warm crimson festive backdrop -->
    <rect width="1200" height="675" fill="url(#festiveBg)"/>
    <circle cx="80" cy="70" r="240" fill="#B91C1C" opacity="0.45" filter="url(#softGlow)"/>
    <circle cx="1130" cy="610" r="270" fill="#B91C1C" opacity="0.45" filter="url(#softGlow)"/>
    <circle cx="600" cy="310" r="290" fill="#D97706" opacity="0.14" filter="url(#softGlow)"/>

    <!-- Subtle Ghanaian / Pan-African geometric gold heritage corner weaves -->
    <g opacity="0.22" stroke="url(#goldFoil)" stroke-width="2" fill="none">
      <path d="M 0 120 L 120 0 M 0 160 L 160 0 M 0 200 L 200 0"/>
      <path d="M 1200 555 L 1080 675 M 1200 515 L 1040 675 M 1200 475 L 1000 675"/>
    </g>

    ${bokeh}
    ${sparkles}

    <!-- Double metallic gold festive border frame -->
    <rect x="34" y="34" width="1132" height="607" rx="22" fill="none" stroke="url(#goldFoil)" stroke-width="2.5" opacity="0.85"/>
    <rect x="46" y="46" width="1108" height="583" rx="16" fill="none" stroke="#FDE68A" stroke-width="1" opacity="0.38"/>

    <!-- Top Brand Pill -->
    <rect x="385" y="78" width="430" height="42" rx="21" fill="url(#crimsonRibbon)" stroke="url(#goldFoil)" stroke-width="1.5"/>
    <text x="600" y="105" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="14" fill="#FFFBEB" letter-spacing="2.2">FUTURE FINDER · FESTIVE EDITION</text>

    <!-- Main Festive Headline -->
    <text x="600" y="218" text-anchor="middle" font-family="Dela Gothic One" font-size="68" fill="#FFFFFF" letter-spacing="-1">SEASON’S</text>
    <text x="600" y="302" text-anchor="middle" font-family="Dela Gothic One" font-size="72" fill="url(#goldFoil)" letter-spacing="-1">GREETINGS</text>

    <!-- Subtitle Banner -->
    <text x="600" y="358" text-anchor="middle" font-family="Anton" font-size="30" fill="#FCA5A5" letter-spacing="3.5">&amp; PROSPEROUS NEW YEAR TO OUR COMMUNITY</text>

    <!-- Divider line with central star -->
    <line x1="330" y1="392" x2="565" y2="392" stroke="url(#goldFoil)" stroke-width="1.5" opacity="0.65"/>
    <polygon points="${starPolygon(600, 392, 5, 13, 5.5)}" fill="url(#goldFoil)"/>
    <line x1="635" y1="392" x2="870" y2="392" stroke="url(#goldFoil)" stroke-width="1.5" opacity="0.65"/>

    <!-- Warm Community Message -->
    <text x="600" y="440" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="20" fill="#E2E8F0">Thank you for dreaming, learning, and growing with us this year.</text>
    <text x="600" y="472" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="20" fill="#FEF08A">Start the New Year strong with verified 2027 scholarships, jobs &amp; summits.</text>

    <!-- Bottom Highlight Pills -->
    <g transform="translate(600, 542)">
      <rect x="-420" y="-24" width="265" height="46" rx="10" fill="#0F352B" stroke="#FDE68A" stroke-opacity="0.45"/>
      <text x="-287" y="5" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="14.5" fill="#F8FAFC">154+ Verified Guides</text>

      <rect x="-132" y="-24" width="265" height="46" rx="10" fill="url(#crimsonRibbon)" stroke="#FDE68A" stroke-opacity="0.7"/>
      <text x="0" y="5" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="14.5" fill="#FFFBEB">Q1 Scholarships Open</text>

      <rect x="155" y="-24" width="265" height="46" rx="10" fill="#0F352B" stroke="#FDE68A" stroke-opacity="0.45"/>
      <text x="287" y="5" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="14.5" fill="#F8FAFC">100% Free Access</text>
    </g>

    <text x="600" y="608" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="13.5" fill="#A7F3D0" letter-spacing="1.8">FUTUREFINDER.BLOG · ROOTED IN GHANA, OPEN TO THE WORLD</text>
  </svg>`;
}

// 2. New Year Kickoff Flyer (Jan 1 – Jan 31)
function buildNewYearKickoffSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
    <defs>
      <linearGradient id="nyBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B1120"/>
        <stop offset="55%" stop-color="#1E1B4B"/>
        <stop offset="100%" stop-color="#0F172A"/>
      </linearGradient>
      <linearGradient id="nyGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FEF9C3"/>
        <stop offset="50%" stop-color="#FACC15"/>
        <stop offset="100%" stop-color="#EA580C"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="675" fill="url(#nyBg)"/>
    <circle cx="1040" cy="120" r="220" fill="#D32F2F" opacity="0.28"/>
    <circle cx="150" cy="560" r="240" fill="#2563EB" opacity="0.25"/>
    <rect x="38" y="38" width="1124" height="599" rx="20" fill="none" stroke="url(#nyGold)" stroke-width="2.5" opacity="0.8"/>
    <text x="600" y="118" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="15" fill="#FDE047" letter-spacing="2.8">NEW YEAR KICKOFF SEASON</text>
    <text x="600" y="238" text-anchor="middle" font-family="Dela Gothic One" font-size="72" fill="#FFFFFF">NEW YEAR.</text>
    <text x="600" y="328" text-anchor="middle" font-family="Dela Gothic One" font-size="72" fill="url(#nyGold)">NEW HORIZONS.</text>
    <text x="600" y="405" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="21" fill="#E2E8F0">Make this the year you submit the application that changes your trajectory.</text>
    <text x="600" y="442" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="20" fill="#93C5FD">Explore Q1 Fellowships, TEF $5,000 Seed Grants &amp; Global Master’s Awards.</text>
    <rect x="410" y="495" width="380" height="52" rx="26" fill="#D32F2F"/>
    <text x="600" y="527" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="16" fill="#FFFFFF" letter-spacing="1">FUTUREFINDER.BLOG · START YOUR SHORTLIST</text>
  </svg>`;
}

// 3. Ghana Heritage Month Flyer (March)
function buildGhanaHeritageSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
    <rect width="1200" height="675" fill="#0B1310"/>
    <rect x="0" y="0" width="1200" height="14" fill="#CE1126"/>
    <rect x="0" y="14" width="1200" height="14" fill="#FCD116"/>
    <rect x="0" y="28" width="1200" height="14" fill="#006B3F"/>
    <polygon points="${starPolygon(600, 130, 5, 42, 16)}" fill="#FCD116"/>
    <text x="600" y="246" text-anchor="middle" font-family="Dela Gothic One" font-size="62" fill="#FFFFFF">GHANA HERITAGE</text>
    <text x="600" y="330" text-anchor="middle" font-family="Dela Gothic One" font-size="64" fill="#FCD116">&amp; YOUTH EXCELLENCE</text>
    <text x="600" y="406" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="21" fill="#E2E8F0">Celebrating Ghanaian talent, bold entrepreneurship, and global scholarship winners.</text>
    <rect x="420" y="476" width="360" height="50" rx="25" fill="#006B3F" stroke="#FCD116" stroke-width="2"/>
    <text x="600" y="507" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="16" fill="#FFFFFF" letter-spacing="1.2">EXPLORE GHANA &amp; GLOBAL ROLES</text>
  </svg>`;
}

const FLYERS = [
  ['festive-season-flyer.jpg', buildFestiveHolidaySvg()],
  ['new-year-kickoff-flyer.jpg', buildNewYearKickoffSvg()],
  ['ghana-heritage-flyer.jpg', buildGhanaHeritageSvg()],
];

for (const [filename, svg] of FLYERS) {
  await sharp(Buffer.from(svg))
    .resize(1200, 675)
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(OUT_DIR, filename));
}
console.log('Generated 3 seasonal flyers in public/images/seasonal/');
