import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import matter from 'gray-matter';
import sharp from 'sharp';

const EVENTS_DIR = path.resolve('public/images/events');
const OPPS_DIR = path.resolve('public/images/opportunities');
const CACHE_DIR = path.join(os.tmpdir(), 'ff-photo-pool-cache');
fs.mkdirSync(EVENTS_DIR, { recursive: true });
fs.mkdirSync(OPPS_DIR, { recursive: true });
fs.mkdirSync(CACHE_DIR, { recursive: true });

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
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapLines(text, maxChars = 40, maxLines = 2) {
  const words = String(text).trim().split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxChars || !current) {
      current = next;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  const usedWords = lines.join(' ').split(/\s+/).filter(Boolean).length;
  const remaining = words.slice(usedWords).join(' ');
  if (remaining) {
    lines.push(remaining.length > maxChars + 3 ? `${remaining.slice(0, maxChars).trim()}…` : remaining);
  } else if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines.slice(0, maxLines);
}

// 32 diverse photographic sources cached once to /tmp for fast sharp compositing
const PHOTO_POOL = {
  // Tech, AI, Coding & Data
  'tech-women-coding': { url: 'https://images.pexels.com/photos/1181260/pexels-photo-1181260.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'tech-code-screen': { local: 'public/images/topics/ai-tech-coding.jpg' },
  'tech-dev-team': { url: 'https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'tech-server-gpu': { url: 'https://images.pexels.com/photos/17489160/pexels-photo-17489160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'tech-network-rack': { url: 'https://images.pexels.com/photos/5050305/pexels-photo-5050305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'tech-robotics': { local: 'public/images/events/tech-robotics-ai.jpg' },
  // Conferences, Stages, Diplomacy & Summits
  'conf-keynote-screen': { url: 'https://images.pexels.com/photos/29708258/pexels-photo-29708258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'conf-panel-mic': { url: 'https://images.pexels.com/photos/8345975/pexels-photo-8345975.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'conf-crowd-warm': { url: 'https://images.pexels.com/photos/2833037/pexels-photo-2833037.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'conf-stage-lights': { local: 'public/images/events/tech-stage-crowd.jpg' },
  'conf-night-arena': { url: 'https://images.pexels.com/photos/31129059/pexels-photo-31129059.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'conf-african-hall': { local: 'public/images/topics/african-summit-audience.jpg' },
  'conf-auditorium': { local: 'public/images/topics/conference-summit.jpg' },
  'diplomacy-flags': { url: 'https://images.pexels.com/photos/5505451/pexels-photo-5505451.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'diplomacy-rostrum': { url: 'https://images.pexels.com/photos/6950156/pexels-photo-6950156.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'diplomacy-delegates': { url: 'https://images.pexels.com/photos/38111333/pexels-photo-38111333.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  // Global Cities & Campuses
  'city-madrid': { url: 'https://images.pexels.com/photos/41365036/pexels-photo-41365036.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'city-geneva-alps': { url: 'https://images.pexels.com/photos/6318902/pexels-photo-6318902.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'city-tokyo': { url: 'https://images.pexels.com/photos/29764058/pexels-photo-29764058.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'uni-france': { local: 'public/images/campus-france.jpg' },
  'uni-berlin': { local: 'public/images/topics/europe-university-berlin.jpg' },
  'uni-library': { local: 'public/images/topics/historic-library.jpg' },
  'uni-campus-brick': { local: 'public/images/campus.jpg' },
  'uni-lecture-hall': { url: 'https://images.pexels.com/photos/8199165/pexels-photo-8199165.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'uni-classroom-prof': { url: 'https://images.pexels.com/photos/9159054/pexels-photo-9159054.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'grad-caps-throw': { url: 'https://images.pexels.com/photos/29229903/pexels-photo-29229903.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'grad-ghana-trio': { local: 'public/images/hero-3.jpg' },
  'grad-selfie': { local: 'public/images/hero-1.jpg' },
  'students-laptop': { local: 'public/images/hero-4.jpg' },
  // Careers, Startups, Engineering, Healthcare, Agriculture & Corporate
  'startup-pitch': { local: 'public/images/topics/startup-founders.jpg' },
  'startup-prototype': { url: 'https://images.pexels.com/photos/7414020/pexels-photo-7414020.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'startup-collab': { url: 'https://images.pexels.com/photos/18999469/pexels-photo-18999469.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'corp-banking': { local: 'public/images/topics/banking-corporate.jpg' },
  'corp-office-team': { url: 'https://images.pexels.com/photos/7658251/pexels-photo-7658251.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'corp-support': { url: 'https://images.pexels.com/photos/7689745/pexels-photo-7689745.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'remote-laptop': { local: 'public/images/topics/remote-work-admin.jpg' },
  'eng-industrial': { local: 'public/images/topics/engineering-industrial.jpg' },
  'health-lab': { local: 'public/images/topics/healthcare-laboratory.jpg' },
  'agri-solar': { local: 'public/images/topics/sustainability-agri.jpg' },
  'community-team': { local: 'public/images/community-team.jpg' },
  'accra-it-workshop': { url: 'https://images.pexels.com/photos/33920044/pexels-photo-33920044.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'accra-eng-collab': { url: 'https://images.pexels.com/photos/39850239/pexels-photo-39850239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'campus-fair-talk': { url: 'https://images.pexels.com/photos/7972537/pexels-photo-7972537.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'campus-advising': { url: 'https://images.pexels.com/photos/7972554/pexels-photo-7972554.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'mentor-laptop-class': { url: 'https://images.pexels.com/photos/9159087/pexels-photo-9159087.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'solar-expo-engineers': { url: 'https://images.pexels.com/photos/4254172/pexels-photo-4254172.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
};

const photoCache = new Map();
async function getBasePhoto(key) {
  if (photoCache.has(key)) return photoCache.get(key);
  const spec = PHOTO_POOL[key];
  if (!spec) throw new Error(`Unknown photo key: ${key}`);
  let buf;
  if (spec.local) {
    buf = fs.readFileSync(path.resolve(spec.local));
  } else {
    const cachedFile = path.join(CACHE_DIR, `${key}.jpg`);
    if (fs.existsSync(cachedFile)) {
      buf = fs.readFileSync(cachedFile);
    } else {
      const res = await fetch(spec.url);
      if (!res.ok) throw new Error(`Failed downloading ${key}: ${res.status}`);
      buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(cachedFile, buf);
    }
  }
  const resized = await sharp(buf).resize(960, 540, { fit: 'cover', position: 'attention' }).toBuffer();
  photoCache.set(key, resized);
  return resized;
}

function buildEditorialBannerOverlay({ badge, title, meta, accent }) {
  const lines = wrapLines(title, 36, 2);
  const twoLines = lines.length === 2;
  const barTop = twoLines ? 378 : 408;
  const barHeight = twoLines ? 116 : 88;
  const badgeY = barTop + 18;
  const line1Y = barTop + 50;
  const line2Y = barTop + 82;
  const metaY = twoLines ? barTop + 108 : barTop + 80;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
    <defs>
      <linearGradient id="scrim" x1="0" y1="0.28" x2="0" y2="1">
        <stop offset="0%" stop-color="#070B14" stop-opacity="0"/>
        <stop offset="48%" stop-color="#070B14" stop-opacity="0.62"/>
        <stop offset="100%" stop-color="#070B14" stop-opacity="0.94"/>
      </linearGradient>
    </defs>
    <rect width="960" height="540" fill="url(#scrim)"/>
    <rect x="0" y="534" width="960" height="6" fill="${accent}"/>

    <rect x="26" y="${barTop}" width="7" height="${barHeight}" rx="3.5" fill="${accent}"/>
    <text x="46" y="${badgeY}" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="12.5" fill="${accent}" letter-spacing="1.6">${esc(badge.toUpperCase())}</text>
    <text x="46" y="${line1Y}" font-family="DejaVu Sans, Arial, sans-serif" font-weight="800" font-size="25" fill="#FFFFFF">${esc(lines[0])}</text>
    ${twoLines ? `<text x="46" y="${line2Y}" font-family="DejaVu Sans, Arial, sans-serif" font-weight="800" font-size="25" fill="#FFFFFF">${esc(lines[1])}</text>` : ''}
    <text x="46" y="${metaY}" font-family="DejaVu Sans, Arial, sans-serif" font-weight="600" font-size="14" fill="#CBD5E1">${esc(meta)}</text>
  </svg>`;
}

// ── 1. GENERATE ALL 26 REAL UPCOMING EVENT BANNERS (udga & replay already have official flyers) ──
const REAL_EVENT_BANNERS = [
  { file: 'tef-seed-capital-2027.jpg', photo: 'startup-prototype', badge: 'PAN-AFRICAN SEED GRANT', title: 'Tony Elumelu Foundation 2027', meta: '1–31 Jan 2027 · $5,000 Seed Capital', accent: '#F87171' },
  { file: 'ces-las-vegas-2027.jpg', photo: 'tech-robotics', badge: 'GLOBAL TECH & EUREKA PARK', title: 'CES 2027 Las Vegas', meta: '6–9 Jan 2027 · Las Vegas, USA', accent: '#38BDF8' },
  { file: 'pycon-ci-abidjan-2027.jpg', photo: 'tech-dev-team', badge: 'WEST AFRICA PYTHON & DATA', title: 'PyCon Côte d’Ivoire 2027', meta: '22–23 Jan 2027 · Abidjan, Ivory Coast', accent: '#FACC15' },
  { file: 'web-summit-qatar-2027.jpg', photo: 'conf-auditorium', badge: '30,000+ FOUNDERS & VCS', title: 'Web Summit Qatar 2027', meta: '31 Jan – 3 Feb 2027 · DECC, Doha', accent: '#A78BFA' },
  { file: 'africa-tech-summit-nairobi-2027.jpg', photo: 'conf-panel-mic', badge: 'FINTECH · AI · VENTURE', title: 'Africa Tech Summit Nairobi', meta: '10–11 Feb 2027 · Sarit Expo, Kenya', accent: '#38BDF8' },
  { file: 'connected-africa-ict-summit-2027.jpg', photo: 'conf-african-hall', badge: 'DIGITAL PUBLIC INFRASTRUCTURE', title: 'Connected Africa & ICT Summit', meta: '15–18 Feb 2027 · Nairobi, Kenya', accent: '#34D399' },
  { file: 'lagos-tech-summits-2027.jpg', photo: 'conf-crowd-warm', badge: '7TH EDITION · 4,000+ ATTENDEES', title: 'Lagos Tech Fest 2027', meta: '22–23 Feb 2027 · Victoria Island, Lagos', accent: '#22C55E' },
  { file: 'tech-revolution-africa-2027.jpg', photo: 'conf-stage-lights', badge: 'DEAL ROOMS & $5K STARTUP FEST', title: 'Tech Revolution Africa 3.0', meta: '25–27 Feb 2027 · Landmark Centre, Lagos', accent: '#FB923C' },
  { file: 'pycon-namibia-windhoek-2027.jpg', photo: 'students-laptop', badge: '12TH EDITION · WORKSHOPS & JOBS FAIR', title: 'PyCon Namibia 2027', meta: '26 Feb – 4 Mar 2027 · Windhoek, Namibia', accent: '#FBBF24' },
  { file: 'mwc-barcelona-4yfn-2027.jpg', photo: 'tech-network-rack', badge: '5G/6G · EDGE AI · 4YFN STARTUPS', title: 'MWC Barcelona & 4YFN 2027', meta: '1–4 Mar 2027 · Fira Gran Via, Spain', accent: '#38BDF8' },
  { file: 'nvidia-gtc-2027.jpg', photo: 'tech-server-gpu', badge: 'FREE VIRTUAL PASS + SAN JOSE', title: 'NVIDIA GTC 2027 AI Conference', meta: '15–18 Mar 2027 · San Jose & Online', accent: '#84CC16' },
  { file: 'amld-africa-accra-2027.jpg', photo: 'tech-women-coding', badge: 'ACCRA, GHANA · AI & HACKATHON', title: 'AMLD Africa Ghana 2027', meta: '22–25 Mar 2027 · Accra, Ghana', accent: '#C9FF00' },
  { file: 'tech-unite-africa-lagos-2027.jpg', photo: 'startup-pitch', badge: 'STARTUP WORLD CUP NIGERIA', title: 'Tech Unite Africa (T.U.A) 2027', meta: '24–25 Mar 2027 · Oriental Hotel, Lagos', accent: '#F97316' },
  { file: 'global-youth-impact-summit-paris-2027.jpg', photo: 'uni-france', badge: '160 FUNDED & PARTIAL SEATS', title: 'Global Youth Impact Summit 2027', meta: '25–28 Mar 2027 · Paris, France', accent: '#60A5FA' },
  { file: 'ghana-ai-summit-2027.jpg', photo: 'conf-keynote-screen', badge: 'GHC 25K NATIONAL AI CHALLENGE', title: 'Ghana AI Summit & Awards 2027', meta: '30–31 Mar 2027 · Accra, Ghana', accent: '#FACC15' },
  { file: 'european-youth-summit-madrid-2027.jpg', photo: 'city-madrid', badge: '300 SCHOLARSHIP PLACES', title: 'European Youth Summit Madrid', meta: '13–16 Apr 2027 · Madrid, Spain', accent: '#F43F5E' },
  { file: 'avca-conference-abidjan-2027.jpg', photo: 'corp-office-team', badge: '23RD ANNUAL VC & PE SUMMIT', title: 'AVCA Conference Abidjan 2027', meta: '19–22 Apr 2027 · Abidjan, Ivory Coast', accent: '#34D399' },
  { file: 'gitex-africa-2027.jpg', photo: 'conf-night-arena', badge: '55,000+ PARTICIPANTS · NORTH STAR', title: 'GITEX Africa Morocco 2027', meta: '26–28 Apr 2027 · Marrakech, Morocco', accent: '#FB7185' },
  { file: 'ai-everything-kenya-2027.jpg', photo: 'tech-code-screen', badge: 'EAST AFRICA AI SUMMIT & EXPO', title: 'AI Everything × GITEX Kenya', meta: '12–14 May 2027 · Sarit & KICC, Nairobi', accent: '#38BDF8' },
  { file: 'web-summit-vancouver-2027.jpg', photo: 'startup-collab', badge: '20,000+ ATTENDEES · NORTH AMERICA', title: 'Web Summit Vancouver 2027', meta: '25–28 May 2027 · Vancouver, Canada', accent: '#A78BFA' },
  { file: 'london-tech-week-2027.jpg', photo: 'corp-banking', badge: '35,000+ BUILDERS & INVESTORS', title: 'London Tech Week 2027', meta: '7–11 Jun 2027 · Olympia London, UK', accent: '#60A5FA' },
  { file: 'vivatech-paris-2027.jpg', photo: 'diplomacy-delegates', badge: 'EUROPE’S BIGGEST STARTUP EVENT', title: 'VivaTech Paris 2027', meta: '16–19 Jun 2027 · Porte de Versailles', accent: '#F472B6' },
  { file: 'itu-ai-for-good-geneva-2027.jpg', photo: 'city-geneva-alps', badge: 'UNITED NATIONS ITU · 10TH YEAR', title: 'AI for Good Global Summit 2027', meta: '21–24 Jun 2027 · Geneva & Free Online', accent: '#38BDF8' },
  { file: 'deep-learning-indaba-2027.jpg', photo: 'uni-lecture-hall', badge: '10TH ANNIVERSARY · AFRICAN ML', title: 'Deep Learning Indaba 2027', meta: '11–16 Jul 2027 · Wits Univ, Johannesburg', accent: '#FBBF24' },
  { file: 'one-young-world-tokyo-2027.jpg', photo: 'city-tokyo', badge: '190+ COUNTRIES · LEADING SCHOLARS', title: 'One Young World Summit Tokyo', meta: '28 Sep – 1 Oct 2027 · Tokyo, Japan', accent: '#2DD4BF' },
  { file: 'yals-accra-2027.jpg', photo: 'diplomacy-rostrum', badge: 'AU YOUTH ASSEMBLY · ACCRA', title: 'Young African Leaders Summit', meta: '25–27 Nov 2027 · Accra, Ghana', accent: '#FACC15' },
  // Newly added Ghana 2026–2027 Free & Flagship Events
  { file: 'tech-wrap-up-accra-2026.jpg', photo: 'conf-african-hall', badge: 'FREE ENTRY · GOOGLE AI CENTER ACCRA', title: 'Tech Wrap Up 2.0: The Next Wave', meta: '16 Dec 2026 · Google AI Community Center, Accra', accent: '#C9FF00' },
  { file: 'africa-talent-week-accra-2026.jpg', photo: 'campus-fair-talk', badge: 'ACCRA · TECH EMPLOYABILITY & CAREERS', title: 'Africa Talent Week — Accra', meta: '15 Dec 2026 · Accra, Ghana', accent: '#38BDF8' },
  { file: 'beyond-ai-watch-accra.jpg', photo: 'accra-eng-collab', badge: 'FREE ENTRY · ACCRA AI COMMUNITY', title: 'Beyond AI: AI Watch Accra', meta: '19 Dec 2026 · Bilili Creative Lab, Accra', accent: '#34D399' },
  { file: 'ghana-national-ai-challenge-2027.jpg', photo: 'accra-it-workshop', badge: 'FREE ENTRY · 16 REGIONS & CAREER FAIR', title: 'Ghana National AI Challenge 2027', meta: '4 Jan – 4 May 2027 · Nationwide & Accra', accent: '#C9FF00' },
  { file: 'tech-lead-ai-coding-lab-accra-2027.jpg', photo: 'mentor-laptop-class', badge: 'FREE IN-PERSON LAB · ACCRA', title: 'Tech Lead AI Coding & Leadership Lab', meta: '23 Jan 2027 · Accra, Ghana', accent: '#38BDF8' },
  { file: 'ai-and-your-career-google-accra-2027.jpg', photo: 'community-team', badge: 'FREE WORKSHOP · GOOGLE ACCRA', title: 'AI & Your Career Workshop', meta: '2 Feb 2027 · Google Accra, Ghana', accent: '#22C55E' },
  { file: 'ummah-tech-fest-accra-2027.jpg', photo: 'conf-crowd-warm', badge: 'ACCRA · 40+ WORKSHOPS & $50K HACKATHON', title: 'Ummah Tech Fest Ghana 2027', meta: '15–17 Jan 2027 · Accra, Ghana', accent: '#FBBF24' },
  { file: 'accra-international-college-fair-2027.jpg', photo: 'campus-fair-talk', badge: 'FREE STUDENT ENTRY · STUDY ABROAD EXPO', title: 'Accra International College Fair', meta: '20 Feb 2027 · Mövenpick Hotel, Accra', accent: '#60A5FA' },
  { file: 'worldview-education-fair-accra-2027.jpg', photo: 'grad-ghana-trio', badge: 'FREE STUDENT REGISTRATION · ACCRA', title: 'Worldview Education Fair Ghana', meta: '10 Apr 2027 · Mövenpick Hotel, Accra', accent: '#34D399' },
  { file: 'access-masters-mba-accra-2027.jpg', photo: 'campus-advising', badge: 'FREE 1-ON-1 ADMISSIONS MEETINGS', title: 'Access Masters & MBA Tour Accra', meta: '14 Apr 2027 · Accra Marriott Hotel', accent: '#A78BFA' },
  { file: 'africa-energy-tech-conference-accra-2027.jpg', photo: 'solar-expo-engineers', badge: 'ACCRA · ENERGY TECH & YOUTH FORUM', title: 'Africa Energy Tech Conference 2027', meta: '25–28 May 2027 · Accra, Ghana', accent: '#FACC15' },
  { file: 'ghana-investment-trade-week-2027.jpg', photo: 'agri-solar', badge: 'FREE VISITOR PASS · RENEWABLES & TRADE', title: 'Ghana Investment & Megawatt Expo', meta: '6–8 Jul 2027 · Palms Convention, Accra', accent: '#34D399' },
  { file: 'tech-in-ghana-accra-2027.jpg', photo: 'conf-keynote-screen', badge: 'GHANA’S FLAGSHIP TECH CONFERENCE', title: 'Tech in Ghana Conference 2027', meta: '25–26 Sep 2027 · Accra, Ghana', accent: '#FB7185' },
];

console.log('Generating 26 real Photographic Event Banners...');
for (const ev of REAL_EVENT_BANNERS) {
  const base = await getBasePhoto(ev.photo);
  const svg = buildEditorialBannerOverlay(ev);
  await sharp(base)
    .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
    .jpeg({ quality: 83, mozjpeg: true })
    .toFile(path.join(EVENTS_DIR, ev.file));
}

// ── 2. GENERATE BESPOKE PHOTOGRAPHIC COVERS FOR ALL 125 NON-WORLD-CUP OPPORTUNITIES ──
const CATEGORY_ACCENTS = {
  jobs: '#60A5FA',
  scholarships: '#34D399',
  'study-abroad': '#C084FC',
  entrepreneurship: '#FB923C',
  'growth-mindset': '#F87171',
};

const CATEGORY_LABELS = {
  jobs: 'VERIFIED CAREER OPPORTUNITY',
  scholarships: 'SCHOLARSHIP & FUNDING',
  'study-abroad': 'GLOBAL STUDY PATHWAY',
  entrepreneurship: 'FOUNDER GRANT & ACCELERATOR',
  'growth-mindset': 'FELLOWSHIP & CAREER GUIDE',
};

function pickOpportunityPhotoKey(slug, title, category, hashIndex) {
  const hay = `${slug} ${title}`;
  if (/\b(ai|ibm bob|datacamp|zindi|data science|google cloud|agent builder|iliad|mest|digital africa|botswana tech)\b/i.test(hay)) {
    return ['tech-code-screen', 'tech-women-coding', 'tech-dev-team', 'tech-server-gpu'][hashIndex % 4];
  }
  if (/\b(laboratory|diagnostics|radiologist|rivia|fhi 360|health collaborative|knust|emergency preparedness|mel officer)\b/i.test(hay)) {
    return 'health-lab';
  }
  if (/\b(mine|geologist|metallurgist|anglogold|epiroc|construction|steel|metal craft|electrofax|electric motor|ac technician|air conditioning|telecom|civil site|safety officer|filling station)\b/i.test(hay)) {
    return ['eng-industrial', 'tech-network-rack'][hashIndex % 2];
  }
  if (/\b(agribusiness|growher|agripreneur|fao|food and agriculture|oceanlove|circularise|circular economy|go green|schneider)\b/i.test(hay)) {
    return 'agri-solar';
  }
  if (category === 'entrepreneurship' || /\b(tony elumelu|anzisha|bridge seed|silicon valley|swiss re|incubator|accelerator|venture|autopadi)\b/i.test(hay)) {
    return ['startup-pitch', 'startup-prototype', 'startup-collab'][hashIndex % 3];
  }
  if (/\b(customer service|skynet|sales|showroom|virtual assistant|administrative|digital marketing)\b/i.test(hay)) {
    return ['corp-support', 'remote-laptop', 'corp-office-team'][hashIndex % 3];
  }
  if (slug === 'orange-inspire-creative-program-alx-2026') return 'community-team';
  if (slug === 'gates-foundation-global-vacancies-2026') return 'diplomacy-delegates';
  if (slug === 'commonwealth-shared-scholarship-uk-2026') return 'grad-caps-throw';
  if (slug === 'clarendon-fund-oxford-2026') return 'uni-library';
  if (/\b(gcb bank|nestl|afdb|african development bank|procurement|contract|fidelity bank|management trainee|gates foundation)\b/i.test(hay)) {
    return ['corp-banking', 'corp-office-team', 'startup-collab', 'diplomacy-delegates'][hashIndex % 4];
  }
  if (/\b(lecturer|academic city)\b/i.test(hay)) {
    return 'uni-classroom-prof';
  }
  if (/\b(mandela washington|yale world fellows|irex|quiz|lumumba|ambassador|leadership competition|wacsi|armed forces|hospitality|grill cook|chef)\b/i.test(hay)) {
    return ['diplomacy-flags', 'diplomacy-rostrum', 'conf-african-hall'][hashIndex % 3];
  }
  if (/\b(france|french|sciences po|eiffel|paris)\b/i.test(hay)) {
    return ['uni-france', 'diplomacy-delegates'][hashIndex % 2];
  }
  if (/\b(switzerland|swiss|eth zurich|epfl|geneva)\b/i.test(hay)) {
    return ['city-geneva-alps', 'uni-berlin'][hashIndex % 2];
  }
  if (/\b(spain|spanish|italy|italian|maeci|portugal|greece|greek|croatia|romania|bulgaria|turkiye|turkey)\b/i.test(hay)) {
    return ['city-madrid', 'uni-campus-brick', 'grad-caps-throw'][hashIndex % 3];
  }
  if (/\b(oxford|cambridge|clarendon|rhodes|chevening|commonwealth|united kingdom|\buk\b|imperial college|warwick|ireland|essay)\b/i.test(hay)) {
    return ['uni-library', 'uni-campus-brick', 'grad-caps-throw'][hashIndex % 3];
  }
  if (/\b(germany|german|daad|humboldt|heidelberg|heinrich|munich|netherlands|holland|wageningen|belgium|ares|sweden|swedish|finland|edufi|denmark|austria|oead|poland|hungary|czech|estonia|latvia|lithuania|slovenia|russia)\b/i.test(hay)) {
    return ['uni-berlin', 'uni-campus-brick', 'uni-lecture-hall', 'grad-selfie'][hashIndex % 4];
  }
  if (/\b(getfund|ghana|cape town|uct|ckodon|tap africa|mentorship)\b/i.test(hay)) {
    return ['grad-ghana-trio', 'students-laptop', 'community-team'][hashIndex % 3];
  }
  return ['uni-campus-brick', 'grad-caps-throw', 'uni-lecture-hall'][hashIndex % 3];
}

let oppCount = 0;
for (const category of ['jobs', 'scholarships', 'study-abroad', 'entrepreneurship', 'growth-mindset']) {
  const dir = path.resolve('content', category);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.mdx'));
  for (const file of files) {
    const slug = file.replace(/\.mdx$/, '');
    if (/^(wc2026-|world-cup-2026-)/.test(slug)) continue; // Keep custom 3D hexagonal flag posters

    const { data } = matter(fs.readFileSync(path.join(dir, file), 'utf8'));
    if (data.coverImage || data.thumbnail) continue; // Keep official flyers (UDGA, ATU, JLMCF)

    const cleanTitle = String(data.title || slug).replace(/^\[CLOSED\]\s*/i, '').trim();
    const displayTitle = cleanTitle.split(/\s[—–]\s/)[0].replace(/\s*\([^)]*\)\s*$/, '').trim();
    const location = String(data.location || 'Global / Online').slice(0, 42);
    const deadline = String(data.deadline || 'Open Guide');
    const meta = `${location} · ${/^\d{4}-\d{2}-\d{2}$/.test(deadline) ? `Closes ${deadline}` : deadline}`;

    const hashIndex = Array.from(slug).reduce((s, ch) => s + ch.charCodeAt(0), 0);
    const photoKey = pickOpportunityPhotoKey(slug, cleanTitle, category, hashIndex);
    const base = await getBasePhoto(photoKey);
    const svg = buildEditorialBannerOverlay({
      badge: CATEGORY_LABELS[category] || 'OPPORTUNITY',
      title: displayTitle,
      meta,
      accent: CATEGORY_ACCENTS[category] || '#60A5FA',
    });

    await sharp(base)
      .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(OPPS_DIR, `${category}-${slug}.jpg`));
    oppCount++;
  }
}

console.log(`Generated ${oppCount} bespoke photographic cover images in public/images/opportunities/`);
