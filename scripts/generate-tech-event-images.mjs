import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const EVENTS_DIR = path.resolve('public/images/events');
fs.mkdirSync(EVENTS_DIR, { recursive: true });

const userFontDir = path.join(os.homedir(), '.local/share/fonts');
fs.mkdirSync(userFontDir, { recursive: true });
for (const fontFile of ['Anton-Regular.ttf', 'DelaGothicOne-Regular.ttf']) {
  const src = path.resolve('scripts/fonts', fontFile);
  const dst = path.join(userFontDir, fontFile);
  if (fs.existsSync(src) && !fs.existsSync(dst)) {
    fs.copyFileSync(src, dst);
  }
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Subtle editorial bottom-gradient overlay so real event photography shines while identifying each summit
function buildPhotoOverlaySvg({ badge, title, meta, accent }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
    <defs>
      <linearGradient id="photoScrim" x1="0" y1="0.32" x2="0" y2="1">
        <stop offset="0%" stop-color="#070B14" stop-opacity="0"/>
        <stop offset="52%" stop-color="#070B14" stop-opacity="0.58"/>
        <stop offset="100%" stop-color="#070B14" stop-opacity="0.93"/>
      </linearGradient>
    </defs>
    <rect width="960" height="540" fill="url(#photoScrim)"/>
    <rect x="0" y="534" width="960" height="6" fill="${accent}"/>

    <g transform="translate(28, 412)">
      <rect x="0" y="0" width="8" height="84" rx="4" fill="${accent}"/>
      <text x="22" y="20" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="13" fill="${accent}" letter-spacing="1.8">${esc(badge)}</text>
      <text x="22" y="54" font-family="Dela Gothic One, DejaVu Sans, sans-serif" font-size="27" fill="#FFFFFF">${esc(title)}</text>
      <text x="22" y="80" font-family="DejaVu Sans, Arial, sans-serif" font-weight="600" font-size="15" fill="#E2E8F0">${esc(meta)}</text>
    </g>
  </svg>`;
}

const EVENT_PHOTO_CARDS = [
  {
    file: 'amld-africa-accra-2027.jpg',
    source: 'https://images.pexels.com/photos/1181260/pexels-photo-1181260.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: 'APPLIED ML & HACKATHON',
    title: 'AMLD AFRICA GHANA 2027',
    meta: '22–25 March 2027 · Accra, Ghana',
    accent: '#C9FF00',
  },
  {
    file: 'ghana-ai-summit-2027.jpg',
    source: 'https://images.pexels.com/photos/29708258/pexels-photo-29708258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: 'SUMMIT & NATIONAL AI CHALLENGE',
    title: 'GHANA AI SUMMIT 2027',
    meta: '30–31 March 2027 · Accra, Ghana',
    accent: '#FACC15',
  },
  {
    file: 'africa-tech-summit-nairobi-2027.jpg',
    source: 'https://images.pexels.com/photos/8345975/pexels-photo-8345975.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: 'FINTECH · AI · VENTURE',
    title: 'AFRICA TECH SUMMIT 2027',
    meta: '10–11 Feb 2027 · Sarit Expo Centre, Nairobi',
    accent: '#38BDF8',
  },
  {
    file: 'connected-africa-ict-summit-2027.jpg',
    localSource: 'public/images/topics/african-summit-audience.jpg',
    badge: 'DIGITAL PUBLIC INFRASTRUCTURE & AI',
    title: 'CONNECTED AFRICA SUMMIT',
    meta: '15–18 Feb 2027 · Nairobi, Kenya',
    accent: '#34D399',
  },
  {
    file: 'lagos-tech-summits-2027.jpg',
    source: 'https://images.pexels.com/photos/2833037/pexels-photo-2833037.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: '7TH EDITION · 4,000+ ATTENDEES',
    title: 'LAGOS TECH FEST 2027',
    meta: '22–23 Feb 2027 · Victoria Island, Lagos',
    accent: '#22C55E',
  },
  {
    file: 'tech-revolution-africa-2027.jpg',
    source: 'https://images.pexels.com/photos/22669860/pexels-photo-22669860.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: 'DEAL ROOMS & $5K STARTUP PITCH',
    title: 'TECH REVOLUTION AFRICA 3.0',
    meta: '25–27 Feb 2027 · Landmark Centre, Lagos',
    accent: '#FB923C',
  },
  {
    file: 'gitex-africa-2027.jpg',
    source: 'https://images.pexels.com/photos/31129059/pexels-photo-31129059.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: 'CONTINENTAL TECH & STARTUP SHOW',
    title: 'GITEX AFRICA MOROCCO',
    meta: '26–28 April 2027 · Marrakech, Morocco',
    accent: '#F43F5E',
  },
  {
    file: 'ai-everything-kenya-2027.jpg',
    source: 'https://images.pexels.com/photos/8566534/pexels-photo-8566534.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: 'EAST AFRICA AI & ROBOTICS EXPO',
    title: 'AI EVERYTHING × GITEX KENYA',
    meta: '12–14 May 2027 · Sarit & KICC, Nairobi',
    accent: '#60A5FA',
  },
  {
    file: 'web-summit-qatar-2027.jpg',
    localSource: 'public/images/topics/conference-summit.jpg',
    badge: '30,000+ FOUNDERS & GLOBAL VCS',
    title: 'WEB SUMMIT QATAR 2027',
    meta: '31 Jan – 3 Feb 2027 · DECC, Doha',
    accent: '#A78BFA',
  },
  {
    file: 'mwc-barcelona-4yfn-2027.jpg',
    source: 'https://images.pexels.com/photos/5050305/pexels-photo-5050305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: '5G/6G · EDGE AI · 4YFN STARTUPS',
    title: 'MWC BARCELONA & 4YFN',
    meta: '1–4 March 2027 · Fira Gran Via, Spain',
    accent: '#38BDF8',
  },
  {
    file: 'nvidia-gtc-2027.jpg',
    source: 'https://images.pexels.com/photos/17489160/pexels-photo-17489160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: 'GLOBAL AI & GPU DEVELOPER SUMMIT',
    title: 'NVIDIA GTC 2027',
    meta: '15–18 March 2027 · San Jose & Free Virtual',
    accent: '#84CC16',
  },
  {
    file: 'tef-seed-capital-2027.jpg',
    source: 'https://images.pexels.com/photos/7414020/pexels-photo-7414020.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    badge: '$5,000 NON-RETURNABLE SEED CAPITAL',
    title: 'TEF 2027 FOUNDER WINDOW',
    meta: '1–31 Jan 2027 · Pan-African Online',
    accent: '#F87171',
  },
  {
    file: 'scholarships-clinic-jan-2027.jpg',
    localSource: 'public/images/topics/historic-library.jpg',
    badge: 'LIVE ESSAY & CV WALKTHROUGH',
    title: '2027 SCHOLARSHIPS CLINIC',
    meta: '16 Jan 2027 · Live Online Community Session',
    accent: '#FBBF24',
  },
  {
    file: 'volunteer-open-house-2027.jpg',
    localSource: 'public/images/community-team.jpg',
    badge: 'MEET OUR GHANA EDITORIAL TEAM',
    title: 'VOLUNTEER OPEN HOUSE',
    meta: '6 Feb 2027 · Remote Community Call',
    accent: '#FB7185',
  },
];

for (const item of EVENT_PHOTO_CARDS) {
  let photoBuffer;
  if (item.localSource) {
    photoBuffer = fs.readFileSync(path.resolve(item.localSource));
  } else {
    const res = await fetch(item.source);
    if (!res.ok) throw new Error(`Failed fetching photo for ${item.file}: ${res.status}`);
    photoBuffer = Buffer.from(await res.arrayBuffer());
  }

  const overlay = buildPhotoOverlaySvg(item);
  await sharp(photoBuffer)
    .resize(960, 540, { fit: 'cover', position: 'attention' })
    .composite([{ input: Buffer.from(overlay), top: 0, left: 0 }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(EVENTS_DIR, item.file));
}

console.log(`Generated ${EVENT_PHOTO_CARDS.length} unique photographic event banners in public/images/events/`);
