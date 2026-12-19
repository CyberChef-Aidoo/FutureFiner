import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const COURSES_DIR = path.resolve('public/images/courses');
const CACHE_DIR = path.join(os.tmpdir(), 'ff-photo-pool-cache');
fs.mkdirSync(COURSES_DIR, { recursive: true });
fs.mkdirSync(CACHE_DIR, { recursive: true });

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapLines(text, maxChars = 36, maxLines = 2) {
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

const PHOTOS = {
  'cyber-code': { local: 'public/images/topics/ai-tech-coding.jpg' },
  'server-rack': { url: 'https://images.pexels.com/photos/5050305/pexels-photo-5050305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'gpu-blue': { url: 'https://images.pexels.com/photos/17489160/pexels-photo-17489160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'women-coding': { url: 'https://images.pexels.com/photos/1181260/pexels-photo-1181260.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'dev-office': { url: 'https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=2800' },
  'accra-it': { url: 'https://images.pexels.com/photos/33920044/pexels-photo-33920044.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'accra-collab': { url: 'https://images.pexels.com/photos/39850239/pexels-photo-39850239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'mentor-laptop': { url: 'https://images.pexels.com/photos/9159087/pexels-photo-9159087.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'remote-admin': { local: 'public/images/topics/remote-work-admin.jpg' },
  'robotics-ai': { local: 'public/images/events/tech-robotics-ai.jpg' },
  'library-study': { local: 'public/images/topics/historic-library.jpg' },
  'lecture-hall': { url: 'https://images.pexels.com/photos/8199165/pexels-photo-8199165.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'startup-pitch': { local: 'public/images/topics/startup-founders.jpg' },
  'corp-team': { url: 'https://images.pexels.com/photos/7658251/pexels-photo-7658251.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'it-support': { url: 'https://images.pexels.com/photos/7689745/pexels-photo-7689745.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'community-team': { local: 'public/images/community-team.jpg' },
  'students-laptop': { local: 'public/images/hero-4.jpg' },
  'study-table': { local: 'public/images/hero-6.jpg' },
  'ui-ux-monitors': { url: 'https://images.pexels.com/photos/326518/pexels-photo-326518.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'web-design-desk': { url: 'https://images.pexels.com/photos/285814/pexels-photo-285814.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'color-creative': { url: 'https://images.pexels.com/photos/17279854/pexels-photo-17279854.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'modern-desk-laptop': { url: 'https://images.pexels.com/photos/16323586/pexels-photo-16323586.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'code-editor-dark': { url: 'https://images.pexels.com/photos/34803985/pexels-photo-34803985.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  'gen-ghana-aws': { url: 'https://res.cloudinary.com/generation/image/upload/w_1200,h_675,c_fill,g_auto,q_auto:good/ghana/2024/10/Large-ESTHER_3-1.jpg' },
  'gen-ghana-dm': { url: 'https://res.cloudinary.com/generation/image/upload/w_1200,h_675,c_fill,g_auto,q_auto:good/ghana/2024/07/Large-GENERATION-GHANA-47-e1727363724587.jpg' },
  'gen-ghana-data': { url: 'https://res.cloudinary.com/generation/image/upload/w_1200,h_675,c_fill,g_auto,q_auto:good/ghana/2024/10/Large-DM-COHORT1-KUMASI_159.jpg' },
  'gen-ghana-upskill': { url: 'https://res.cloudinary.com/generation/image/upload/w_1200,h_675,c_fill,g_auto,q_auto:good/ghana/2025/07/Medium-Digital-Freelancing.jpg' },
  'gen-ghana-web': { url: 'https://res.cloudinary.com/generation/image/upload/w_1200,h_675,c_fill,g_auto,q_auto:good/ghana/2024/09/Large-GENERATION-GHANA-42-1.jpg' },
  'gen-ghana-dcs': { url: 'https://images.pexels.com/photos/7709184/pexels-photo-7709184.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
};

const cache = new Map();
async function getPhoto(key) {
  if (cache.has(key)) return cache.get(key);
  const item = PHOTOS[key];
  let buf;
  if (item.local) {
    buf = fs.readFileSync(path.resolve(item.local));
  } else {
    const file = path.join(CACHE_DIR, `course-${key}.jpg`);
    if (fs.existsSync(file)) {
      buf = fs.readFileSync(file);
    } else {
      const res = await fetch(item.url);
      if (!res.ok) throw new Error(`Failed fetching ${key}: ${res.status}`);
      buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(file, buf);
    }
  }
  const resized = await sharp(buf).resize(960, 540, { fit: 'cover', position: 'attention' }).toBuffer();
  cache.set(key, resized);
  return resized;
}

function buildCourseOverlay({ provider, title, meta, accent }) {
  const lines = wrapLines(title, 35, 2);
  const two = lines.length === 2;
  const barTop = two ? 378 : 408;
  const barH = two ? 116 : 88;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
    <defs>
      <linearGradient id="scrim" x1="0" y1="0.24" x2="0" y2="1">
        <stop offset="0%" stop-color="#070B14" stop-opacity="0.06"/>
        <stop offset="48%" stop-color="#070B14" stop-opacity="0.66"/>
        <stop offset="100%" stop-color="#070B14" stop-opacity="0.95"/>
      </linearGradient>
    </defs>
    <rect width="960" height="540" fill="url(#scrim)"/>
    <rect x="0" y="534" width="960" height="6" fill="${accent}"/>
    <rect x="26" y="${barTop}" width="7" height="${barH}" rx="3.5" fill="${accent}"/>
    <text x="46" y="${barTop + 18}" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="12.5" fill="${accent}" letter-spacing="1.6">${esc(provider.toUpperCase())}</text>
    <text x="46" y="${barTop + 50}" font-family="DejaVu Sans, Arial, sans-serif" font-weight="800" font-size="25" fill="#FFFFFF">${esc(lines[0])}</text>
    ${two ? `<text x="46" y="${barTop + 82}" font-family="DejaVu Sans, Arial, sans-serif" font-weight="800" font-size="25" fill="#FFFFFF">${esc(lines[1])}</text>` : ''}
    <text x="46" y="${two ? barTop + 108 : barTop + 80}" font-family="DejaVu Sans, Arial, sans-serif" font-weight="600" font-size="14" fill="#CBD5E1">${esc(meta)}</text>
  </svg>`;
}

const COURSE_BANNERS = [
  // Ghana's Flagship One Million Coders Programme (onemillioncoders.gov.gh)
  { file: 'omcp-ghana-portal.jpg', photo: 'accra-it', provider: 'ONE MILLION CODERS GHANA · PHASE 3 FREE', title: 'One Million Coders Programme', meta: '30+ Courses · Online & 130 Ghana Centres · Free', accent: '#FACC15' },
  { file: 'omcp-ai-professional.jpg', photo: 'accra-collab', provider: 'ONE MILLION CODERS GHANA · FREE', title: 'AI Essentials & AI Professional', meta: '4–8 Hours · Online Beginner · GenAI Workflows', accent: '#34D399' },
  { file: 'omcp-software-dev.jpg', photo: 'women-coding', provider: 'ONE MILLION CODERS GHANA · FREE', title: 'Back-End Python, PHP & C++ Development', meta: '42–70 Hours · Online · APIs, Databases & OOP', accent: '#FBBF24' },
  { file: 'omcp-cyber-cdpo.jpg', photo: 'mentor-laptop', provider: 'ONE MILLION CODERS GHANA · FREE', title: 'Cybersecurity, Network Support & CDPO', meta: 'Self-Paced & In-Person · Ghana DPC & Cisco Backed', accent: '#38BDF8' },
  // Additional Verified Cisco NetAcad Free Courses
  { file: 'cisco-cyber-threat-management.jpg', photo: 'cyber-code', provider: 'CISCO NETACAD · FREE', title: 'Cyber Threat Management', meta: '16 Hours · 16 Labs · Governance & Threat Response', accent: '#38BDF8' },
  { file: 'cisco-javascript-essentials.jpg', photo: 'students-laptop', provider: 'CISCO NETACAD × JS INSTITUTE', title: 'JavaScript Essentials 1 & 2', meta: '70 Hours · Free Self-Paced · JSE/JSA Aligned', accent: '#FACC15' },
  { file: 'cisco-linux-essentials.jpg', photo: 'dev-office', provider: 'CISCO NETACAD × NDG · FREE', title: 'Linux Unhatched & Linux Essentials', meta: '8–70 Hours · Browser Linux CLI · LPI Aligned', accent: '#34D399' },
  { file: 'cisco-intro-iot.jpg', photo: 'robotics-ai', provider: 'CISCO NETACAD · FREE', title: 'Introduction to IoT & Digital Transformation', meta: '6 Hours · Beginner · Smart Systems & Packet Tracer', accent: '#A78BFA' },
  // Cisco NetAcad Free Courses
  { file: 'cisco-intro-cybersecurity.jpg', photo: 'cyber-code', provider: 'CISCO NETACAD · FREE', title: 'Introduction to Cybersecurity', meta: '6 Hours · Beginner · 7 Labs + Digital Badge', accent: '#38BDF8' },
  { file: 'cisco-networking-basics.jpg', photo: 'server-rack', provider: 'CISCO NETACAD · FREE', title: 'Networking Basics', meta: '22 Hours · Beginner · Self-Paced + Badge', accent: '#38BDF8' },
  { file: 'cisco-python-essentials.jpg', photo: 'women-coding', provider: 'CISCO NETACAD × PYTHON INSTITUTE', title: 'Python Essentials 1 & 2', meta: '70 Hours · Beginner–Intermediate · PCEP Voucher', accent: '#34D399' },
  { file: 'cisco-data-science-python.jpg', photo: 'accra-collab', provider: 'CISCO NETACAD · FREE', title: 'Data Science Essentials with Python', meta: '40 Hours · 20 Labs · Pandas & Matplotlib', accent: '#34D399' },
  { file: 'cisco-data-analytics.jpg', photo: 'remote-admin', provider: 'CISCO NETACAD · FREE', title: 'Data Analytics Essentials', meta: '30 Hours · Beginner · Excel, SQL & Tableau', accent: '#38BDF8' },
  { file: 'cisco-ethical-hacker.jpg', photo: 'gpu-blue', provider: 'CISCO NETACAD · FREE', title: 'Ethical Hacker', meta: '70 Hours · Intermediate · Offensive Security', accent: '#C9FF00' },
  { file: 'cisco-endpoint-network-defense.jpg', photo: 'it-support', provider: 'CISCO NETACAD · FREE', title: 'Endpoint Security & Network Defense', meta: '54 Hours · 60 Labs · SOC & Firewall Skills', accent: '#38BDF8' },
  { file: 'cisco-apply-ai.jpg', photo: 'robotics-ai', provider: 'CISCO NETACAD · FREE COLLECTION', title: 'Apply AI & Modern AI Skills', meta: '39 Hours · 5 Courses · Prompts, LLMs & Resumes', accent: '#A78BFA' },
  { file: 'cisco-packet-tracer.jpg', photo: 'mentor-laptop', provider: 'CISCO NETACAD · FREE', title: 'Getting Started with Packet Tracer', meta: '2 Hours · Includes Free Simulator Download', accent: '#38BDF8' },
  { file: 'cisco-ccna-itn.jpg', photo: 'dev-office', provider: 'CISCO NETACAD · FREE SELF-PACED', title: 'CCNA: Introduction to Networks (ITN)', meta: '70 Hours · 90 Labs · IPv4/IPv6 & Subnetting', accent: '#60A5FA' },
  // Cisco Paid Official Paths
  { file: 'cisco-u-ccna-paid.jpg', photo: 'server-rack', provider: 'CISCO U. · PAID CERT PATH', title: 'Implementing & Administering Cisco Solutions (CCNA)', meta: '37.5 Hours · 31 Virtual Labs · 200-301 Exam Prep', accent: '#FBBF24' },
  { file: 'cisco-cyberops-paid.jpg', photo: 'cyber-code', provider: 'CISCO NETACAD & NDG · PAID LABS', title: 'CyberOps Associate (200-201 CBROPS)', meta: '70 Hours · 46 Live SOC Labs · Instructor-Led', accent: '#F97316' },
  // Other Verified Free Platforms
  { file: 'ibm-skillsbuild-ai-cyber.jpg', photo: 'accra-it', provider: 'IBM SKILLSBUILD · FREE', title: 'AI, Cybersecurity & Data Fundamentals', meta: 'Self-Paced · Beginner · IBM Credly Badges', accent: '#60A5FA' },
  { file: 'harvard-cs50x.jpg', photo: 'lecture-hall', provider: 'HARVARD UNIVERSITY · FREE COURSE', title: 'CS50x: Introduction to Computer Science', meta: '11 Weeks · C, Python, SQL, JS & Free CS50 Cert', accent: '#F87171' },
  { file: 'aws-cloud-practitioner.jpg', photo: 'gpu-blue', provider: 'AWS SKILL BUILDER · FREE', title: 'AWS Cloud Practitioner Essentials', meta: '6 Hours · Beginner · Official AWS Cloud Path', accent: '#FBBF24' },
  { file: 'microsoft-learn-ai-azure.jpg', photo: 'study-table', provider: 'MICROSOFT LEARN · FREE', title: 'Azure & Generative AI Fundamentals', meta: 'Self-Paced · Official AZ-900 & AI-900 Modules', accent: '#38BDF8' },
  { file: 'freecodecamp-fullstack.jpg', photo: 'students-laptop', provider: 'FREECODECAMP · 100% FREE', title: 'Responsive Web, JS & Python Certifications', meta: '300 Hours/Cert · Project-Based · Free Verified Cert', accent: '#34D399' },
  { file: 'google-cloud-skills-boost.jpg', photo: 'corp-team', provider: 'GOOGLE CLOUD · FREE BADGES', title: 'Cloud Digital Leader & Generative AI', meta: '15 Hours · Beginner · Hands-On Cloud Labs', accent: '#60A5FA' },
  // Other Verified Paid / Sponsored Platforms
  { file: 'alx-africa-tech-programs.jpg', photo: 'community-team', provider: 'ALX AFRICA · PAID ACCESS FEE', title: 'Software Engineering, Data & AI Career Essentials', meta: '3–12 Months · $5/mo Access Fee · Sponsored Tuition', accent: '#34D399' },
  { file: 'google-cybersecurity-coursera.jpg', photo: 'cyber-code', provider: 'GOOGLE × COURSERA · PAID / AID', title: 'Google Cybersecurity Professional Certificate', meta: '6 Months (170h) · Python, Linux, SIEM & Security+', accent: '#FBBF24' },
  { file: 'google-data-analytics-coursera.jpg', photo: 'remote-admin', provider: 'GOOGLE × COURSERA · PAID / AID', title: 'Google Data Analytics Professional Certificate', meta: '6 Months · SQL, Spreadsheets, R & Tableau', accent: '#FBBF24' },
  { file: 'google-it-support-coursera.jpg', photo: 'it-support', provider: 'GOOGLE × COURSERA · PAID / AID', title: 'Google IT Support Professional Certificate', meta: '6 Months (100h+) · Networking, Linux & CompTIA A+', accent: '#FBBF24' },
  { file: 'google-project-management-coursera.jpg', photo: 'startup-pitch', provider: 'GOOGLE × COURSERA · PAID / AID', title: 'Google Project Management Certificate', meta: '6 Months (140h+) · Agile, Scrum & PMI CAPM Hours', accent: '#FB923C' },
  { file: 'deeplearning-ai-ml-coursera.jpg', photo: 'library-study', provider: 'DEEPLEARNING.AI × COURSERA · PAID', title: 'Machine Learning Specialization (Andrew Ng)', meta: '3 Months · Python, TensorFlow & Applied ML', accent: '#F43F5E' },
  // 16 Newly Scraped Digital Skills Programmes (Ghana, Africa & Global)
  { file: 'mtn-skills-academy.jpg', photo: 'community-team', provider: 'MTN SKILLS ACADEMY · 100% FREE', title: 'Digital Skills, Coding, Marketing & AI Job Board', meta: 'Self-Paced · Free Certificates · Open in Ghana & Africa', accent: '#FACC15' },
  { file: 'telecel-startocode-ghana.jpg', photo: 'accra-it', provider: 'TELECEL STARTOCODE × OMCP GHANA', title: 'Multilingual Coding & Digital Career Skills', meta: '100% Free Access · Interactive Projects · Ghana Youth', accent: '#F87171' },
  { file: 'cisco-hardware-os-basics.jpg', photo: 'it-support', provider: 'CISCO NETACAD · FREE DIGITAL LITERACY', title: 'Computer Hardware & Operating Systems Basics', meta: '18 Hours · PC, Mobile, Windows & Linux + Cisco Badge', accent: '#38BDF8' },
  { file: 'hubspot-digital-marketing-crm.jpg', photo: 'web-design-desk', provider: 'HUBSPOT ACADEMY · FREE CERTIFICATIONS', title: 'Digital Marketing, Inbound, SEO & CRM', meta: '2–8 Hours/Cert · Free Exam + Verifiable Badge', accent: '#FB923C' },
  { file: 'google-skillshop-analytics-ads.jpg', photo: 'modern-desk-laptop', provider: 'GOOGLE SKILLSHOP · FREE OFFICIAL CERTS', title: 'Google Analytics (GA4) & Google Ads Certifications', meta: 'Self-Paced · Free Training + Free Google Exam', accent: '#34D399' },
  { file: 'hp-life-digital-business.jpg', photo: 'startup-pitch', provider: 'HP LIFE (HP FOUNDATION) · FREE', title: 'Digital Business, Social Marketing, Finance & AI', meta: '30+ Short Courses · Free Certificate of Completion', accent: '#60A5FA' },
  { file: 'canva-design-school-ai.jpg', photo: 'color-creative', provider: 'CANVA DESIGN SCHOOL · FREE CERT', title: 'Graphic Design, Branding & Canva AI Certification', meta: 'Self-Paced · Visual Design + Official Canva AI Badge', accent: '#C084FC' },
  { file: 'salesforce-trailhead-crm.jpg', photo: 'corp-team', provider: 'SALESFORCE TRAILHEAD · FREE BADGES', title: 'CRM Administration, Data & Agentforce AI', meta: 'Self-Paced · Gamified Trails & Superbadges', accent: '#38BDF8' },
  { file: 'oracle-oci-ai-foundations.jpg', photo: 'gpu-blue', provider: 'ORACLE UNIVERSITY · FREE EXAM & COURSE', title: 'OCI Cloud & Agentic AI Foundations Associate', meta: 'Self-Paced · Free Training + Free Official Oracle Exam', accent: '#F87171' },
  { file: 'github-skills-git-actions.jpg', photo: 'code-editor-dark', provider: 'GITHUB SKILLS · 100% FREE', title: 'Interactive Git, Pull Requests & GitHub Actions', meta: 'Hands-On Repo Labs · Open-Source & CI/CD Workflows', accent: '#C9FF00' },
  { file: 'huggingface-llm-agents.jpg', photo: 'robotics-ai', provider: 'HUGGING FACE LEARN · FREE CERTIFICATE', title: 'LLM, NLP & AI Agents Course', meta: 'Self-Paced · Build Real AI Agents + Free Certificate', accent: '#FACC15' },
  { file: 'zapier-no-code-automation.jpg', photo: 'remote-admin', provider: 'ZAPIER ACADEMY · FREE CERTIFICATES', title: 'No-Code Workflow Automation & AI Builder', meta: 'Self-Paced · Automate Apps, Sheets & CRM Without Code', accent: '#FB923C' },
  { file: 'semrush-seo-content-academy.jpg', photo: 'study-table', provider: 'SEMRUSH ACADEMY · FREE EXAMS', title: 'Technical SEO, Keyword Research & Content Marketing', meta: '1–4 Hours/Course · Free Official SEO Certifications', accent: '#A78BFA' },
  { file: 'kaggle-learn-data-microcourses.jpg', photo: 'accra-collab', provider: 'KAGGLE LEARN (GOOGLE) · FREE CERTS', title: 'Python, SQL, Pandas & Intro to Machine Learning', meta: '4 Hours/Course · Browser Notebooks + Free Certificates', accent: '#38BDF8' },
  { file: 'google-ux-design-coursera.jpg', photo: 'ui-ux-monitors', provider: 'GOOGLE × COURSERA · PAID / AID', title: 'Google UX Design Professional Certificate (Figma)', meta: '6 Months · 7 Courses · Wireframes, Figma & 3 Portfolios', accent: '#F472B6' },
  { file: 'google-digital-marketing-coursera.jpg', photo: 'web-design-desk', provider: 'GOOGLE × COURSERA · PAID / AID', title: 'Google Digital Marketing & E-Commerce Certificate', meta: '6 Months · 8 Courses · Shopify, GA4, SEO & Canva', accent: '#FBBF24' },
  // 6 Verified Generation Ghana Programmes (ghana.generation.org — 100% Free-of-Charge)
  { file: 'gen-ghana-aws-cloud-intensive.jpg', photo: 'gen-ghana-aws', provider: 'GENERATION GHANA × AZUBI AFRICA · FREE', title: 'AWS Cloud Intensive (Cloud & AI)', meta: '14 Weeks Online + 12-Week Placement · 2 AWS Badges', accent: '#38BDF8' },
  { file: 'gen-ghana-web-developer.jpg', photo: 'gen-ghana-web', provider: 'GENERATION GHANA · 100% FREE BOOTCAMP', title: 'Full-Stack Web Developer Programme', meta: '12 Weeks In-Person (Accra) · JS, React, Node & Python', accent: '#34D399' },
  { file: 'gen-ghana-data-analyst.jpg', photo: 'gen-ghana-data', provider: 'GENERATION GHANA · 100% FREE BOOTCAMP', title: 'Data Analyst Programme (Accra & Kumasi)', meta: '14 Weeks Hybrid · Excel, SQL, Power BI & Python', accent: '#FACC15' },
  { file: 'gen-ghana-data-analyst-upskill.jpg', photo: 'gen-ghana-upskill', provider: 'GENERATION GHANA · FREE WEEKEND UPSKILL', title: 'Data Analyst Upskill (Part-Time)', meta: '8 Weeks Online (Sat & Sun) · Working Professionals', accent: '#60A5FA' },
  { file: 'gen-ghana-digital-marketing.jpg', photo: 'gen-ghana-dm', provider: 'GENERATION GHANA · 100% FREE BOOTCAMP', title: 'Digital Marketing & Freelance Bootcamp', meta: '14 Weeks Online/In-Person · SEO, SEM, Canva & WP', accent: '#FB923C' },
  { file: 'gen-ghana-digital-customer-service.jpg', photo: 'gen-ghana-dcs', provider: 'GENERATION GHANA · 100% FREE BOOTCAMP', title: 'Digital Customer Service Programme', meta: '8 Weeks Online · CRM, Tech Support & Job Placement', accent: '#2DD4BF' },
];

for (const item of COURSE_BANNERS) {
  const base = await getPhoto(item.photo);
  const svg = buildCourseOverlay(item);
  await sharp(base)
    .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
    .jpeg({ quality: 83, mozjpeg: true })
    .toFile(path.join(COURSES_DIR, item.file));
}

console.log(`Generated ${COURSE_BANNERS.length} verified course cover banners in public/images/courses/`);
