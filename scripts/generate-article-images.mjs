import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const MATCHES_DIR = path.resolve('public/images/matches');
const TOPICS_DIR = path.resolve('public/images/topics');
const EVENTS_DIR = path.resolve('public/images/events');
fs.mkdirSync(MATCHES_DIR, { recursive: true });
fs.mkdirSync(TOPICS_DIR, { recursive: true });
fs.mkdirSync(EVENTS_DIR, { recursive: true });

// Ensure Anton & Dela Gothic One are installed in user fontconfig directory for librsvg
const userFontDir = path.join(os.homedir(), '.local/share/fonts');
fs.mkdirSync(userFontDir, { recursive: true });
for (const fontFile of ['Anton-Regular.ttf', 'DelaGothicOne-Regular.ttf']) {
  const src = path.resolve('scripts/fonts', fontFile);
  const dst = path.join(userFontDir, fontFile);
  if (fs.existsSync(src) && !fs.existsSync(dst)) {
    fs.copyFileSync(src, dst);
  }
}

const W = 1200;
const H = 675;

// Fast deterministic PRNG & value noise for organic brushstroke, stipple, and chenille wool fibers
function hash2(x, y) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function smoothNoise(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

function fbm(x, y) {
  return (
    0.55 * smoothNoise(x, y) +
    0.30 * smoothNoise(x * 2.13 + 17.1, y * 2.13 + 9.4) +
    0.15 * smoothNoise(x * 4.41 + 3.7, y * 4.41 + 28.2)
  );
}

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : v | 0;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

// Signed distance to a flat-top regular hexagon (horizontal top/bottom, pointed left/right)
function sdHexagon(px, py, circumR, cr) {
  let x = Math.abs(px);
  let y = Math.abs(py);
  const kx = -0.866025404;
  const ky = 0.5;
  const kz = 0.577350269;
  const inR = circumR * 0.866025404 - cr;
  const dot = Math.min(kx * x + ky * y, 0);
  x -= 2 * dot * kx;
  y -= 2 * dot * ky;
  x -= Math.max(-kz * inR, Math.min(kz * inR, x));
  y -= inR;
  const dist = Math.hypot(x, y) * (y < 0 ? -1 : 1);
  return dist - cr;
}

// 1. Build the gritty painted street-art canvas background buffer once (1200x675 RGBA)
function buildPaintedCanvasBuffer() {
  const buf = Buffer.alloc(W * H * 4);

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      // Base charcoal-black painted backdrop
      let r = 10;
      let g = 11;
      let b = 14;

      const nLow = fbm(x * 0.014, y * 0.014);
      const grain = hash2(x, y);

      // Top-center-right white dry-brush paint sweep
      if (y < 92 && x > 420 && x < 1030) {
        const u = x * 0.96 - y * 0.28;
        const v = x * 0.28 + y * 0.96;
        const bristle = smoothNoise(u * 0.012, v * 0.36) * 0.7 + hash2(x >> 1, y) * 0.3;
        const edgeY = 44 + (nLow - 0.5) * 26;
        const maskX = smoothstep(430, 560, x) * (1 - smoothstep(880, 1020, x));
        const maskY = 1 - smoothstep(edgeY - 18, edgeY + 14, y);
        const alpha = Math.max(0, Math.min(1, maskX * maskY * smoothstep(0.28, 0.78, bristle) * 0.85));
        r = lerp(r, 238, alpha);
        g = lerp(g, 240, alpha);
        b = lerp(b, 242, alpha);
      }

      // Top-left burnt crimson + fiery orange layered circles with stipple spray shadow
      const dCrimson = Math.hypot(x - 62, y - 96) + (nLow - 0.5) * 12;
      if (dCrimson < 276) {
        const a = 1 - smoothstep(271, 276, dCrimson);
        r = lerp(r, 128, a);
        g = lerp(g, 29, a);
        b = lerp(b, 20, a);
      }
      const dOrange = Math.hypot(x + 4, y - 68) + (nLow - 0.5) * 10;
      if (dOrange < 216) {
        const a = 1 - smoothstep(211, 216, dOrange);
        // Dark stipple/spray halftone shadow on lower-left curve of orange circle
        const stippleZone = smoothstep(85, 215, y) * (1 - smoothstep(0, 155, x));
        const spray = stippleZone * (grain > 0.42 - stippleZone * 0.35 ? 0.52 : 0.12);
        const orR = 238 * (1 - spray);
        const orG = 86 * (1 - spray * 1.1);
        const orB = 18 * (1 - spray);
        r = lerp(r, orR, a);
        g = lerp(g, orG, a);
        b = lerp(b, orB, a);
      }

      // Top-right deep forest-teal crescent + electric neon-lime circle
      const dTeal = Math.hypot(x - 1175, y - 220) + (nLow - 0.5) * 12;
      if (dTeal < 285) {
        const a = 1 - smoothstep(280, 285, dTeal);
        r = lerp(r, 14, a);
        g = lerp(g, 114, a);
        b = lerp(b, 78, a);
      }
      const dLime = Math.hypot(x - 1228, y - 242) + (nLow - 0.5) * 10;
      if (dLime < 238) {
        const a = 1 - smoothstep(233, 238, dLime);
        r = lerp(r, 207, a);
        g = lerp(g, 252, a);
        b = lerp(b, 8, a);
      }

      // Bottom diagonal cobalt/royal blue painted canvas sweep
      const blueTopY = 368 + x * 0.088 + (nLow - 0.5) * 24 + (smoothNoise(x * 0.08, y * 0.02) - 0.5) * 8;
      if (y > blueTopY - 8) {
        const a = smoothstep(blueTopY - 6, blueTopY + 5, y);
        const brushVar = (fbm(x * 0.025 + y * 0.008, y * 0.09) - 0.5) * 32;
        const gradX = x / W;
        const bluR = 22 + gradX * 8 + brushVar * 0.45;
        const bluG = 66 + (1 - gradX) * 22 + brushVar * 0.7;
        const bluB = 188 + (1 - Math.abs(gradX - 0.35)) * 32 + brushVar;
        r = lerp(r, bluR, a);
        g = lerp(g, bluG, a);
        b = lerp(b, bluB, a);
      }

      // Right-lower dry-brush yellow-lime paint smear across the blue (under right crest)
      if (x > 730 && x < 1160 && y > 410 && y < 585) {
        const rx = (x - 960) * 0.96 + (y - 495) * 0.26;
        const ry = -(x - 960) * 0.26 + (y - 495) * 0.96;
        const bristle = smoothNoise(rx * 0.015, ry * 0.38) * 0.72 + hash2(x, y >> 1) * 0.28;
        const env = (1 - smoothstep(90, 210, Math.abs(rx))) * (1 - smoothstep(26, 72, Math.abs(ry)));
        const smear = Math.max(0, env * smoothstep(0.36, 0.82, bristle) * 0.74);
        r = lerp(r, 194, smear);
        g = lerp(g, 236, smear);
        b = lerp(b, 22, smear);
      }

      // Bottom-left white chalk/gesso dry-brush sweep
      const gessoTop = 548 + x * 0.29 + (nLow - 0.5) * 20;
      if (y > gessoTop - 26 && x < 480) {
        const rx = x * 0.95 + y * 0.31;
        const ry = -x * 0.31 + y * 0.95;
        const bristle = smoothNoise(rx * 0.018, ry * 0.34) * 0.72 + grain * 0.28;
        const mask = smoothstep(gessoTop - 24, gessoTop + 26, y) * (1 - smoothstep(320, 470, x));
        const chalk = Math.max(0, Math.min(1, mask * smoothstep(0.22, 0.72, bristle) * 0.95));
        r = lerp(r, 244, chalk);
        g = lerp(g, 246, chalk);
        b = lerp(b, 250, chalk);
      }

      // Subtle diagonal woven canvas fabric texture + vintage poster grit across entire frame
      const weave1 = Math.sin((x + y) * 1.15);
      const weave2 = Math.sin((x - y) * 1.15);
      const canvasTex = (weave1 * weave2) * 7.5 + (grain - 0.5) * 15;

      // Occasional micro-scratches on dark upper area
      const scratch = y < 410 && grain > 0.9975 ? 75 : 0;

      const idx = (y * W + x) * 4;
      buf[idx] = clampByte(r + canvasTex + scratch);
      buf[idx + 1] = clampByte(g + canvasTex + scratch);
      buf[idx + 2] = clampByte(b + canvasTex + scratch);
      buf[idx + 3] = 255;
    }
  }
  return buf;
}

// 2. Render a 3D Metallic Gold Bevel + Drop Shadow mask for a hexagon centered at (cx, cy)
function compositeGoldHexFrameAndPatch(canvasBuf, patchBuf, patchSize, cx, cy) {
  const outerR = 178;
  const cornerR = 24;
  const innerPatchR = 148;
  const innerCornerR = 16;

  const minX = Math.max(0, Math.floor(cx - outerR - 36));
  const maxX = Math.min(W - 1, Math.ceil(cx + outerR + 36));
  const minY = Math.max(0, Math.floor(cy - outerR - 28));
  const maxY = Math.min(H - 1, Math.ceil(cy + outerR + 46));

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const idx = (y * W + x) * 4;

      // Cast drop shadow onto canvas (offset down-left slightly & downward)
      const sDist = sdHexagon(dx + 3, dy - 16, outerR + 2, cornerR + 2);
      if (sDist < 26) {
        const shadowAlpha = (1 - smoothstep(-8, 25, sDist)) * 0.68;
        canvasBuf[idx] = clampByte(canvasBuf[idx] * (1 - shadowAlpha));
        canvasBuf[idx + 1] = clampByte(canvasBuf[idx + 1] * (1 - shadowAlpha));
        canvasBuf[idx + 2] = clampByte(canvasBuf[idx + 2] * (1 - shadowAlpha));
      }

      const dOuter = sdHexagon(dx, dy, outerR, cornerR);
      if (dOuter > 1.2) continue;

      const outerCoverage = 1 - smoothstep(-0.8, 1.1, dOuter);
      const dInner = sdHexagon(dx, dy, innerPatchR, innerCornerR);

      let outR = 0;
      let outG = 0;
      let outB = 0;

      if (dInner <= 0.8) {
        // Inside the flag patch opening: sample chenille wool embroidered texture!
        const patchCoverage = 1 - smoothstep(-0.8, 0.8, dInner);

        // Plush chenille / velvety felt fiber jitter along color boundaries
        const jx = (smoothNoise(x * 0.85, y * 0.85) - 0.5) * 3.8 + (hash2(x, y) - 0.5) * 3.2;
        const jy = (smoothNoise(x * 0.85 + 31.7, y * 0.85 + 11.3) - 0.5) * 3.8 + (hash2(x + 19, y + 7) - 0.5) * 3.2;
        const sx = Math.max(0, Math.min(patchSize - 1, Math.round(dx + patchSize / 2 + jx)));
        const sy = Math.max(0, Math.min(patchSize - 1, Math.round(dy + patchSize / 2 + jy)));
        const pIdx = (sy * patchSize + sx) * 4;

        let pr = patchBuf[pIdx];
        let pg = patchBuf[pIdx + 1];
        let pb = patchBuf[pIdx + 2];

        // Fine plush felt / chenille yarn micro-pile shading
        const tuftA = smoothNoise(x * 0.92, y * 0.92);
        const tuftB = smoothNoise((x + 1.1) * 0.92, (y + 1.1) * 0.92);
        const pileSlope = (tuftA - tuftB) * 44;
        const fiberSpeck = (hash2(x * 5, y * 5) - 0.5) * 24;

        // Cushion 3D dome lighting (brighter upper-center, deeper bottom shade)
        const domeLight = 1.06 - (dy / innerPatchR) * 0.16 - (Math.hypot(dx, dy) / innerPatchR) * 0.08;

        // Inner bevel shadow cast by the raised gold rim onto the wool patch
        const rimShadow = 1 - (1 - smoothstep(-15, 0, dInner)) * 0.40;

        const light = domeLight * rimShadow;
        pr = pr * light + pileSlope + fiberSpeck;
        pg = pg * light + pileSlope + fiberSpeck;
        pb = pb * light + pileSlope + fiberSpeck;

        if (patchCoverage > 0.99) {
          outR = pr;
          outG = pg;
          outB = pb;
        } else {
          // Blend inner gold lip at boundary
          outR = lerp(52, pr, patchCoverage);
          outG = lerp(36, pg, patchCoverage);
          outB = lerp(12, pb, patchCoverage);
        }
      }

      if (dInner > -0.8) {
        // 3D Sculpted Double-Bezel Metallic Brushed Gold Frame!
        // t goes from 0 (at inner patch edge) to 1 (at outer hex edge)
        const rimWidth = outerR - innerPatchR; // ~30px
        const t = Math.max(0, Math.min(1, (-dOuter) / (rimWidth * 0.866)));

        // Estimate outward surface normal of hexagon for directional studio reflections
        const angle = Math.atan2(dy, dx);
        const snappedAngle = Math.round(angle / (Math.PI / 3)) * (Math.PI / 3);
        const nx = lerp(Math.cos(angle), Math.cos(snappedAngle), 0.72);
        const ny = lerp(Math.sin(angle), Math.sin(snappedAngle), 0.72);

        // Studio key light from top-left (-0.55, -0.78) + warm rim kicker from right (0.85, -0.2)
        const keyLight = Math.max(0, nx * -0.52 + ny * -0.82);
        const rimKicker = Math.max(0, nx * 0.82 + ny * -0.22) * 0.65;
        const bottomShade = Math.max(0, ny * 0.85);

        // Cross-section profile of double-stepped 3D gold bezel:
        // t in [0..0.16]: outer bevel slope
        // t in [0.16..0.48]: raised outer gold plateau
        // t in [0.48..0.64]: recessed dark bronze groove channel!
        // t in [0.64..0.90]: inner raised gold plateau
        // t in [0.90..1.00]: inner bevel wall dropping into patch
        let profile = 1.0;
        let specBoost = 0;
        if (t < 0.16) {
          profile = 0.42 + (t / 0.16) * 0.65;
          specBoost = keyLight * 55 + rimKicker * 45;
        } else if (t < 0.48) {
          profile = 0.96 + Math.sin(((t - 0.16) / 0.32) * Math.PI) * 0.12;
          specBoost = keyLight * 42 + rimKicker * 28 - bottomShade * 28;
        } else if (t < 0.63) {
          // Deep machined groove channel between outer and inner hex rims
          const gPos = (t - 0.48) / 0.15;
          profile = 0.30 + Math.abs(gPos - 0.5) * 0.55;
          specBoost = -22;
        } else if (t < 0.90) {
          profile = 0.92 + Math.sin(((t - 0.63) / 0.27) * Math.PI) * 0.14;
          specBoost = keyLight * 48 + rimKicker * 22 - bottomShade * 22;
        } else {
          profile = 0.35 + ((1 - t) / 0.10) * 0.45;
          specBoost = -18;
        }

        // Fine brushed-metal anisotropic sheen
        const brush = (smoothNoise(x * 0.35 + y * 0.12, y * 0.35 - x * 0.12) - 0.5) * 14;

        const goldR = 214 * profile + specBoost + brush;
        const goldG = 175 * profile + specBoost * 0.92 + brush * 0.85;
        const goldB = 96 * profile + specBoost * 0.68 + brush * 0.5;

        const bezelBlend = smoothstep(-0.8, 0.8, dInner);
        outR = dInner <= 0.8 ? lerp(outR, goldR, bezelBlend) : goldR;
        outG = dInner <= 0.8 ? lerp(outG, goldG, bezelBlend) : goldG;
        outB = dInner <= 0.8 ? lerp(outB, goldB, bezelBlend) : goldB;
      }

      canvasBuf[idx] = clampByte(lerp(canvasBuf[idx], outR, outerCoverage));
      canvasBuf[idx + 1] = clampByte(lerp(canvasBuf[idx + 1], outG, outerCoverage));
      canvasBuf[idx + 2] = clampByte(lerp(canvasBuf[idx + 2], outB, outerCoverage));
    }
  }
}

function starPoints(cx, cy, points, outerR, innerR, rotationDeg = -90) {
  const coords = [];
  const step = Math.PI / points;
  const start = (rotationDeg * Math.PI) / 180;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = start + i * step;
    coords.push(`${(cx + Math.cos(angle) * r).toFixed(2)},${(cy + Math.sin(angle) * r).toFixed(2)}`);
  }
  return coords.join(' ');
}

function hexSvgPath(cx, cy, r, cornerRadius = 8) {
  const verts = [];
  for (let i = 0; i < 6; i++) {
    const angle = (i * 60 * Math.PI) / 180;
    verts.push({ x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) });
  }
  const segs = [];
  for (let i = 0; i < 6; i++) {
    const prev = verts[(i + 5) % 6];
    const curr = verts[i];
    const next = verts[(i + 1) % 6];
    const d1x = prev.x - curr.x;
    const d1y = prev.y - curr.y;
    const len1 = Math.hypot(d1x, d1y);
    const d2x = next.x - curr.x;
    const d2y = next.y - curr.y;
    const len2 = Math.hypot(d2x, d2y);
    const p1x = curr.x + (d1x / len1) * cornerRadius;
    const p1y = curr.y + (d1y / len1) * cornerRadius;
    const p2x = curr.x + (d2x / len2) * cornerRadius;
    const p2y = curr.y + (d2y / len2) * cornerRadius;
    segs.push(`${i === 0 ? 'M' : 'L'} ${p1x.toFixed(2)} ${p1y.toFixed(2)} Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`);
  }
  return `${segs.join(' ')} Z`;
}

// Rasterize a 340x340 flag SVG for any FIFA team code
function buildFlagSvg(code) {
  const S = 340;
  const cx = S / 2;
  const cy = S / 2;
  const h3 = S / 3;
  const w3 = S / 3;
  let body = '';

  switch (code) {
    case 'GHA':
      body = `<rect width="${S}" height="${h3 + 2}" fill="#D61F26"/>
        <rect y="${h3}" width="${S}" height="${h3 + 2}" fill="#EAB308"/>
        <rect y="${h3 * 2}" width="${S}" height="${h3 + 2}" fill="#046A38"/>
        <polygon points="${starPoints(cx, cy, 5, 54, 21)}" fill="#161616"/>`;
      break;
    case 'CRO': {
      let checks = '';
      const sz = 23;
      const sx = cx - (sz * 5) / 2;
      const sy = cy - 44;
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          checks += `<rect x="${sx + c * sz}" y="${sy + r * sz}" width="${sz}" height="${sz}" fill="${(r + c) % 2 === 0 ? '#DC1F26' : '#F4F6F9'}"/>`;
        }
      }
      body = `<rect width="${S}" height="${h3 + 2}" fill="#DC1F26"/>
        <rect y="${h3}" width="${S}" height="${h3 + 2}" fill="#F1F5F9"/>
        <rect y="${h3 * 2}" width="${S}" height="${h3 + 2}" fill="#162E9B"/>
        <path d="M ${cx - 60} ${cy - 70} L ${cx - 35} ${cy - 92} L ${cx - 12} ${cy - 72} L ${cx} ${cy - 94} L ${cx + 12} ${cy - 72} L ${cx + 35} ${cy - 92} L ${cx + 60} ${cy - 70} L ${cx + 57} ${cy - 44} L ${cx - 57} ${cy - 44} Z" fill="#1854D6"/>
        ${checks}`;
      break;
    }
    case 'PAN':
      body = `<rect width="${cx}" height="${cy}" fill="#F4F6F9"/>
        <rect x="${cx}" width="${cx}" height="${cy}" fill="#DA121A"/>
        <rect y="${cy}" width="${cx}" height="${cy}" fill="#072357"/>
        <rect x="${cx}" y="${cy}" width="${cx}" height="${cy}" fill="#F4F6F9"/>
        <polygon points="${starPoints(cx - 58, cy - 52, 5, 26, 10)}" fill="#072357"/>
        <polygon points="${starPoints(cx + 58, cy + 52, 5, 26, 10)}" fill="#DA121A"/>`;
      break;
    case 'ENG':
      body = `<rect width="${S}" height="${S}" fill="#F4F6F9"/>
        <rect x="${cx - 30}" width="60" height="${S}" fill="#CE1124"/>
        <rect y="${cy - 30}" width="${S}" height="60" fill="#CE1124"/>`;
      break;
    case 'COL':
      body = `<rect width="${S}" height="${cy}" fill="#FCD116"/>
        <rect y="${cy}" width="${S}" height="${S / 4 + 2}" fill="#003893"/>
        <rect y="${cy + S / 4}" width="${S}" height="${S / 4 + 2}" fill="#CE1126"/>`;
      break;
    case 'ECU':
      body = `<rect width="${S}" height="${cy}" fill="#FCD116"/>
        <rect y="${cy}" width="${S}" height="${S / 4 + 2}" fill="#034EA2"/>
        <rect y="${cy + S / 4}" width="${S}" height="${S / 4 + 2}" fill="#ED1C24"/>
        <ellipse cx="${cx}" cy="${cy}" rx="30" ry="38" fill="#034EA2" stroke="#D9A420" stroke-width="7"/>
        <circle cx="${cx}" cy="${cy - 6}" r="12" fill="#FCD116"/>`;
      break;
    case 'ARG':
      body = `<rect width="${S}" height="${h3 + 2}" fill="#74ACDF"/>
        <rect y="${h3}" width="${S}" height="${h3 + 2}" fill="#F4F6F9"/>
        <rect y="${h3 * 2}" width="${S}" height="${h3 + 2}" fill="#74ACDF"/>
        <polygon points="${starPoints(cx, cy, 16, 38, 19)}" fill="#F6B40E"/>
        <circle cx="${cx}" cy="${cy}" r="19" fill="#F6B40E" stroke="#855800" stroke-width="2.5"/>`;
      break;
    case 'ALG':
      body = `<rect width="${cx}" height="${S}" fill="#006233"/>
        <rect x="${cx}" width="${cx}" height="${S}" fill="#F4F6F9"/>
        <circle cx="${cx}" cy="${cy}" r="60" fill="#D21034"/>
        <circle cx="${cx + 16}" cy="${cy}" r="47" fill="#F4F6F9"/>
        <path d="M ${cx} ${cy - 47} A 47 47 0 0 0 ${cx} ${cy + 47} Z" fill="#006233"/>
        <polygon points="${starPoints(cx + 22, cy, 5, 25, 10, -18)}" fill="#D21034"/>`;
      break;
    case 'CPV': {
      let stars = '';
      for (let i = 0; i < 10; i++) {
        const a = (i * 36 * Math.PI) / 180;
        stars += `<polygon points="${starPoints(cx - 24 + Math.cos(a) * 54, cy + 36 + Math.sin(a) * 54, 5, 9, 4)}" fill="#FCD116"/>`;
      }
      body = `<rect width="${S}" height="${S}" fill="#003893"/>
        <rect y="${cy + 18}" width="${S}" height="38" fill="#F4F6F9"/>
        <rect y="${cy + 30}" width="${S}" height="14" fill="#CF2027"/>
        ${stars}`;
      break;
    }
    case 'EGY':
      body = `<rect width="${S}" height="${h3 + 2}" fill="#CE1126"/>
        <rect y="${h3}" width="${S}" height="${h3 + 2}" fill="#F4F6F9"/>
        <rect y="${h3 * 2}" width="${S}" height="${h3 + 2}" fill="#141414"/>
        <path d="M ${cx - 24} ${cy - 26} L ${cx} ${cy - 40} L ${cx + 24} ${cy - 26} L ${cx + 20} ${cy + 28} L ${cx} ${cy + 38} L ${cx - 20} ${cy + 28} Z" fill="#C09300"/>`;
      break;
    case 'BEL':
      body = `<rect width="${w3 + 2}" height="${S}" fill="#141414"/>
        <rect x="${w3}" width="${w3 + 2}" height="${S}" fill="#FDDA24"/>
        <rect x="${w3 * 2}" width="${w3 + 2}" height="${S}" fill="#EF3340"/>`;
      break;
    case 'IRN':
      body = `<rect width="${S}" height="${h3 + 2}" fill="#239F40"/>
        <rect y="${h3}" width="${S}" height="${h3 + 2}" fill="#F4F6F9"/>
        <rect y="${h3 * 2}" width="${S}" height="${h3 + 2}" fill="#DA0000"/>
        <circle cx="${cx}" cy="${cy}" r="30" fill="none" stroke="#DA0000" stroke-width="9"/>
        <rect x="${cx - 4.5}" y="${cy - 36}" width="9" height="72" fill="#DA0000"/>`;
      break;
    case 'BRA':
      body = `<rect width="${S}" height="${S}" fill="#009C3B"/>
        <polygon points="${cx},${cy - 108} ${cx + 134},${cy} ${cx},${cy + 108} ${cx - 134},${cy}" fill="#FFDF00"/>
        <circle cx="${cx}" cy="${cy}" r="60" fill="#002776"/>
        <path d="M ${cx - 58} ${cy - 10} Q ${cx} ${cy - 30} ${cx + 58} ${cy + 14}" fill="none" stroke="#F4F6F9" stroke-width="12"/>`;
      break;
    case 'HAI':
      body = `<rect width="${S}" height="${cy}" fill="#00209F"/>
        <rect y="${cy}" width="${S}" height="${cy}" fill="#D21034"/>
        <rect x="${cx - 40}" y="${cy - 32}" width="80" height="64" rx="5" fill="#F4F6F9"/>
        <polygon points="${cx},${cy - 24} ${cx + 24},${cy + 18} ${cx - 24},${cy + 18}" fill="#006B3F"/>`;
      break;
    case 'CAN':
      body = `<rect width="${S}" height="${S}" fill="#F4F6F9"/>
        <rect width="88" height="${S}" fill="#EE1C25"/>
        <rect x="${S - 88}" width="88" height="${S}" fill="#EE1C25"/>
        <path d="M ${cx} ${cy - 64} L ${cx + 15} ${cy - 33} L ${cx + 40} ${cy - 37} L ${cx + 25} ${cy - 8} L ${cx + 52} ${cy} L ${cx + 23} ${cy + 23} L ${cx + 29} ${cy + 37} L ${cx + 5} ${cy + 33} L ${cx + 5} ${cy + 64} L ${cx - 5} ${cy + 64} L ${cx - 5} ${cy + 33} L ${cx - 29} ${cy + 37} L ${cx - 23} ${cy + 23} L ${cx - 52} ${cy} L ${cx - 25} ${cy - 8} L ${cx - 40} ${cy - 37} L ${cx - 15} ${cy - 33} Z" fill="#EE1C25"/>`;
      break;
    case 'QAT': {
      let zig = `M 0 0 L 102 0`;
      const steps = 9;
      for (let i = 0; i < steps; i++) {
        const y1 = (i + 0.5) * (S / steps);
        const y2 = (i + 1) * (S / steps);
        zig += ` L 132 ${y1.toFixed(1)} L 102 ${y2.toFixed(1)}`;
      }
      zig += ` L 0 ${S} Z`;
      body = `<rect width="${S}" height="${S}" fill="#8A1538"/><path d="${zig}" fill="#F4F6F9"/>`;
      break;
    }
    case 'CZE':
      body = `<rect width="${S}" height="${cy}" fill="#F4F6F9"/>
        <rect y="${cy}" width="${S}" height="${cy}" fill="#D7141A"/>
        <polygon points="0,0 ${cx},${cy} 0,${S}" fill="#11457E"/>`;
      break;
    case 'RSA':
      body = `<rect width="${S}" height="${cy}" fill="#E03C31"/>
        <rect y="${cy}" width="${S}" height="${cy}" fill="#001489"/>
        <path d="M 0 0 L ${cx - 10} ${cy} L 0 ${S}" fill="none" stroke="#F4F6F9" stroke-width="66"/>
        <rect x="${cx - 20}" y="${cy - 33}" width="${S}" height="66" fill="#F4F6F9"/>
        <path d="M 0 0 L ${cx - 10} ${cy} L 0 ${S}" fill="none" stroke="#007749" stroke-width="44"/>
        <rect x="${cx - 20}" y="${cy - 22}" width="${S}" height="44" fill="#007749"/>
        <polygon points="0,36 ${cx - 48},${cy} 0,${S - 36}" fill="#FFB81C"/>
        <polygon points="0,54 ${cx - 68},${cy} 0,${S - 54}" fill="#141414"/>`;
      break;
    case 'CUW':
      body = `<rect width="${S}" height="${S}" fill="#002B7F"/>
        <rect y="${cy + 52}" width="${S}" height="34" fill="#F9E814"/>
        <polygon points="${starPoints(cx - 72, cy - 68, 5, 17, 7)}" fill="#F4F6F9"/>
        <polygon points="${starPoints(cx - 34, cy - 36, 5, 26, 11)}" fill="#F4F6F9"/>`;
      break;
    case 'FRA':
      body = `<rect width="${w3 + 2}" height="${S}" fill="#002395"/>
        <rect x="${w3}" width="${w3 + 2}" height="${S}" fill="#F4F6F9"/>
        <rect x="${w3 * 2}" width="${w3 + 2}" height="${S}" fill="#ED2939"/>`;
      break;
    case 'SEN':
      body = `<rect width="${w3 + 2}" height="${S}" fill="#00853F"/>
        <rect x="${w3}" width="${w3 + 2}" height="${S}" fill="#FDEF42"/>
        <rect x="${w3 * 2}" width="${w3 + 2}" height="${S}" fill="#E31B23"/>
        <polygon points="${starPoints(cx, cy, 5, 42, 16)}" fill="#00853F"/>`;
      break;
    case 'GER':
      body = `<rect width="${S}" height="${h3 + 2}" fill="#141414"/>
        <rect y="${h3}" width="${S}" height="${h3 + 2}" fill="#DD0000"/>
        <rect y="${h3 * 2}" width="${S}" height="${h3 + 2}" fill="#FFCE00"/>`;
      break;
    case 'CIV':
      body = `<rect width="${w3 + 2}" height="${S}" fill="#F77F00"/>
        <rect x="${w3}" width="${w3 + 2}" height="${S}" fill="#F4F6F9"/>
        <rect x="${w3 * 2}" width="${w3 + 2}" height="${S}" fill="#009E60"/>`;
      break;
    case 'MEX':
      body = `<rect width="${w3 + 2}" height="${S}" fill="#006847"/>
        <rect x="${w3}" width="${w3 + 2}" height="${S}" fill="#F4F6F9"/>
        <rect x="${w3 * 2}" width="${w3 + 2}" height="${S}" fill="#CE1126"/>
        <circle cx="${cx}" cy="${cy}" r="30" fill="#8B5A2B"/>
        <path d="M ${cx - 28} ${cy + 18} Q ${cx} ${cy + 38} ${cx + 28} ${cy + 18}" fill="none" stroke="#006847" stroke-width="7"/>`;
      break;
    case 'KOR':
      body = `<rect width="${S}" height="${S}" fill="#F4F6F9"/>
        <circle cx="${cx}" cy="${cy}" r="56" fill="#CD2E3A"/>
        <path d="M ${cx - 56} ${cy} A 56 56 0 0 0 ${cx + 56} ${cy} A 28 28 0 0 0 ${cx} ${cy} A 28 28 0 0 1 ${cx - 56} ${cy} Z" fill="#0047A0"/>
        <rect x="${cx - 90}" y="${cy - 78}" width="36" height="19" fill="#141414" transform="rotate(-35 ${cx - 72} ${cy - 68})"/>
        <rect x="${cx + 54}" y="${cy - 78}" width="36" height="19" fill="#141414" transform="rotate(35 ${cx + 72} ${cy - 68})"/>
        <rect x="${cx - 90}" y="${cy + 58}" width="36" height="19" fill="#141414" transform="rotate(35 ${cx - 72} ${cy + 68})"/>
        <rect x="${cx + 54}" y="${cy + 58}" width="36" height="19" fill="#141414" transform="rotate(-35 ${cx + 72} ${cy + 68})"/>`;
      break;
    case 'NED':
      body = `<rect width="${S}" height="${h3 + 2}" fill="#AE1C28"/>
        <rect y="${h3}" width="${S}" height="${h3 + 2}" fill="#F4F6F9"/>
        <rect y="${h3 * 2}" width="${S}" height="${h3 + 2}" fill="#21468B"/>`;
      break;
    case 'SWE':
      body = `<rect width="${S}" height="${S}" fill="#006AA7"/>
        <rect x="${cx - 50}" width="46" height="${S}" fill="#FECC02"/>
        <rect y="${cy - 23}" width="${S}" height="46" fill="#FECC02"/>`;
      break;
    case 'NZL':
    case 'AUS': {
      const starCol = code === 'NZL' ? '#CC142B' : '#F4F6F9';
      body = `<rect width="${S}" height="${S}" fill="#012169"/>
        <path d="M 0 0 L ${cx} ${cy} M ${cx} 0 L 0 ${cy}" stroke="#F4F6F9" stroke-width="20"/>
        <path d="M 0 0 L ${cx} ${cy} M ${cx} 0 L 0 ${cy}" stroke="#C8102E" stroke-width="10"/>
        <rect x="72" width="26" height="${cy}" fill="#F4F6F9"/>
        <rect y="72" width="${cx}" height="26" fill="#F4F6F9"/>
        <rect x="77" width="16" height="${cy}" fill="#C8102E"/>
        <rect y="77" width="${cx}" height="16" fill="#C8102E"/>
        ${code === 'AUS' ? `<polygon points="${starPoints(cx - 74, cy + 70, 7, 26, 12)}" fill="#F4F6F9"/>` : ''}
        <polygon points="${starPoints(cx + 70, cy - 64, 5, 15, 6)}" fill="${starCol}" stroke="#F4F6F9" stroke-width="2"/>
        <polygon points="${starPoints(cx + 70, cy + 64, 5, 17, 7)}" fill="${starCol}" stroke="#F4F6F9" stroke-width="2"/>
        <polygon points="${starPoints(cx + 36, cy - 8, 5, 14, 6)}" fill="${starCol}" stroke="#F4F6F9" stroke-width="2"/>
        <polygon points="${starPoints(cx + 98, cy - 16, 5, 14, 6)}" fill="${starCol}" stroke="#F4F6F9" stroke-width="2"/>`;
      break;
    }
    case 'POR':
      body = `<rect width="${S * 0.42}" height="${S}" fill="#006600"/>
        <rect x="${S * 0.42}" width="${S * 0.58}" height="${S}" fill="#FF0000"/>
        <circle cx="${S * 0.42}" cy="${cy}" r="44" fill="none" stroke="#FFCC00" stroke-width="9"/>
        <rect x="${S * 0.42 - 22}" y="${cy - 26}" width="44" height="50" rx="12" fill="#FF0000" stroke="#F4F6F9" stroke-width="6"/>`;
      break;
    case 'COD':
      body = `<rect width="${S}" height="${S}" fill="#007FFF"/>
        <path d="M -20 ${S + 10} L ${S + 20} -10" stroke="#F7D618" stroke-width="80"/>
        <path d="M -20 ${S + 10} L ${S + 20} -10" stroke="#CE1021" stroke-width="54"/>
        <polygon points="${starPoints(cx - 76, cy - 74, 5, 30, 12)}" fill="#F7D618"/>`;
      break;
    case 'SCO':
      body = `<rect width="${S}" height="${S}" fill="#005EB8"/>
        <path d="M 0 0 L ${S} ${S} M ${S} 0 L 0 ${S}" stroke="#F4F6F9" stroke-width="48"/>`;
      break;
    case 'MAR':
      body = `<rect width="${S}" height="${S}" fill="#C1272D"/>
        <polygon points="${starPoints(cx, cy, 5, 58, 23)}" fill="none" stroke="#006233" stroke-width="10"/>`;
      break;
    case 'ESP':
      body = `<rect width="${S}" height="${S * 0.25}" fill="#AA151B"/>
        <rect y="${S * 0.25}" width="${S}" height="${S * 0.5}" fill="#F1BF00"/>
        <rect y="${S * 0.75}" width="${S}" height="${S * 0.25}" fill="#AA151B"/>
        <rect x="${cx - 66}" y="${cy - 32}" width="40" height="58" rx="10" fill="#AA151B" stroke="#D4AF37" stroke-width="6"/>`;
      break;
    case 'KSA':
      body = `<rect width="${S}" height="${S}" fill="#006C35"/>
        <rect x="${cx - 80}" y="${cy - 36}" width="160" height="24" rx="6" fill="#F4F6F9"/>
        <rect x="${cx - 64}" y="${cy + 14}" width="128" height="10" rx="5" fill="#F4F6F9"/>`;
      break;
    case 'SUI':
      body = `<rect width="${S}" height="${S}" fill="#DA291C"/>
        <rect x="${cx - 28}" y="${cy - 84}" width="56" height="168" fill="#F4F6F9"/>
        <rect x="${cx - 84}" y="${cy - 28}" width="168" height="56" fill="#F4F6F9"/>`;
      break;
    case 'BIH': {
      let stars = '';
      for (let i = 0; i < 6; i++) {
        stars += `<polygon points="${starPoints(cx - 74 + i * 27, cy - 80 + i * 33, 5, 12, 5)}" fill="#F4F6F9"/>`;
      }
      body = `<rect width="${S}" height="${S}" fill="#002395"/>
        <polygon points="${cx - 50},0 ${cx + 118},0 ${cx + 118},272" fill="#FECB00"/>
        ${stars}`;
      break;
    }
    case 'TUR':
      body = `<rect width="${S}" height="${S}" fill="#E30A17"/>
        <circle cx="${cx - 18}" cy="${cy}" r="58" fill="#F4F6F9"/>
        <circle cx="${cx - 1}" cy="${cy}" r="46" fill="#E30A17"/>
        <polygon points="${starPoints(cx + 44, cy, 5, 25, 10, -18)}" fill="#F4F6F9"/>`;
      break;
    case 'PAR':
      body = `<rect width="${S}" height="${h3 + 2}" fill="#D52B1E"/>
        <rect y="${h3}" width="${S}" height="${h3 + 2}" fill="#F4F6F9"/>
        <rect y="${h3 * 2}" width="${S}" height="${h3 + 2}" fill="#0038A8"/>
        <circle cx="${cx}" cy="${cy}" r="28" fill="#F4F6F9" stroke="#006847" stroke-width="6"/>
        <polygon points="${starPoints(cx, cy, 5, 13, 5)}" fill="#FCD116"/>`;
      break;
    case 'URU': {
      let stripes = `<rect width="${S}" height="${S}" fill="#F4F6F9"/>`;
      const sh = S / 9;
      for (let i = 1; i < 9; i += 2) {
        stripes += `<rect y="${i * sh}" width="${S}" height="${sh}" fill="#0038A8"/>`;
      }
      body = `${stripes}
        <rect width="${S * 0.46}" height="${sh * 5}" fill="#F4F6F9"/>
        <polygon points="${starPoints(84, 86, 16, 30, 15)}" fill="#FCD116"/>
        <circle cx="84" cy="86" r="15" fill="#FCD116"/>`;
      break;
    }
    case 'USA': {
      let stripes = '';
      const sh = S / 13;
      for (let i = 0; i < 13; i++) {
        stripes += `<rect y="${i * sh}" width="${S}" height="${sh + 0.6}" fill="${i % 2 === 0 ? '#B22234' : '#F4F6F9'}"/>`;
      }
      let stars = '';
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 5; c++) {
          stars += `<circle cx="${28 + c * 25}" cy="${26 + r * 29}" r="5" fill="#F4F6F9"/>`;
        }
      }
      body = `${stripes}<rect width="${S * 0.48}" height="${sh * 7}" fill="#3C3B6E"/>${stars}`;
      break;
    }
    default:
      body = `<rect width="${S}" height="${S}" fill="#1E293B"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">${body}</svg>`;
}

// Overlay SVG: Top 2 [3D Flag Soccer Ball] 6, Tall Block VS, REP YOUR SIDE / SELECCIÓN, and Bottom-Right CRO VS GHA
function buildTypographyAndBallOverlaySvg({ leftCode, rightCode }) {
  const centerPent = hexSvgPath(0, 0, 23, 3);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <radialGradient id="sphereLight" cx="35%" cy="28%" r="70%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.48"/>
        <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0"/>
        <stop offset="84%" stop-color="#000000" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0.68"/>
      </radialGradient>
      <linearGradient id="seamGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFF0B8"/>
        <stop offset="50%" stop-color="#C89D46"/>
        <stop offset="100%" stop-color="#6B4A12"/>
      </linearGradient>
      <filter id="ballDrop" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#000000" flood-opacity="0.65"/>
      </filter>
      <clipPath id="ballClip">
        <circle cx="0" cy="0" r="56"/>
      </clipPath>
    </defs>

    <!-- Top 2 [3D Flag-Panelled Soccer Ball] 6 -->
    <g transform="translate(600, 104)">
      <g transform="scale(1.16, 0.94)">
        <text x="-76" y="38" text-anchor="middle" font-family="Dela Gothic One" font-size="118" fill="#F8FAFC">2</text>
        <text x="76" y="38" text-anchor="middle" font-family="Dela Gothic One" font-size="118" fill="#F8FAFC">6</text>
      </g>

      <g transform="translate(0, -2)" filter="url(#ballDrop)">
        <g clip-path="url(#ballClip)">
          <circle cx="0" cy="0" r="56" fill="#F3EFE6"/>

          <!-- Top USA-striped panel -->
          <g>
            <polygon points="-22,-56 22,-56 17,-22 -17,-22" fill="#F8FAFC"/>
            <line x1="-22" y1="-48" x2="22" y2="-48" stroke="#CE1124" stroke-width="4.5"/>
            <line x1="-20" y1="-39" x2="20" y2="-39" stroke="#CE1124" stroke-width="4.5"/>
            <line x1="-18" y1="-30" x2="18" y2="-30" stroke="#CE1124" stroke-width="4.5"/>
            <rect x="-18" y="-54" width="16" height="14" fill="#1E3A8A"/>
          </g>

          <!-- Upper-Right Japan sun panel -->
          <g>
            <polygon points="22,-54 58,-20 44,12 18,-18" fill="#F8FAFC"/>
            <circle cx="37" cy="-18" r="10.5" fill="#DC1F26"/>
          </g>

          <!-- Upper-Left Brazil green/gold panel -->
          <g>
            <polygon points="-22,-54 -58,-20 -44,12 -18,-18" fill="#16A34A"/>
            <polygon points="-37,-31 -25,-18 -37,-5 -49,-18" fill="#FACC15"/>
            <circle cx="-37" cy="-18" r="5.5" fill="#1E3A8A"/>
          </g>

          <!-- Lower-Left Canada red/white panel -->
          <g>
            <polygon points="-56,-12 -20,12 -18,48 -52,36" fill="#F8FAFC"/>
            <polygon points="-58,-12 -42,-4 -40,38 -56,34" fill="#DC1F26"/>
            <circle cx="-31" cy="22" r="6.5" fill="#DC1F26"/>
          </g>

          <!-- Lower-Right Mexico green/white/red panel -->
          <g>
            <polygon points="56,-12 20,12 18,48 52,36" fill="#F8FAFC"/>
            <polygon points="20,12 31,8 30,44 18,48" fill="#15803D"/>
            <polygon points="42,2 56,-10 54,36 41,40" fill="#DC1F26"/>
          </g>

          <!-- Bottom Argentina sky-blue/white panel -->
          <g>
            <polygon points="-18,22 18,22 26,58 -26,58" fill="#F8FAFC"/>
            <rect x="-26" y="23" width="52" height="9" fill="#38BDF8"/>
            <rect x="-26" y="45" width="52" height="12" fill="#38BDF8"/>
            <circle cx="0" cy="39" r="4.5" fill="#F59E0B"/>
          </g>

          <!-- Gold stitched soccer ball seams -->
          <g fill="none" stroke="url(#seamGold)" stroke-width="4.2" stroke-linejoin="round">
            <line x1="-17" y1="-20" x2="-23" y2="-56"/>
            <line x1="17" y1="-20" x2="23" y2="-56"/>
            <line x1="21" y1="-6" x2="56" y2="-18"/>
            <line x1="-21" y1="-6" x2="-56" y2="-18"/>
            <line x1="14" y1="19" x2="36" y2="52"/>
            <line x1="-14" y1="19" x2="-36" y2="52"/>
            <path d="M -22 -44 Q 0 -36 22 -44"/>
            <path d="M -46 28 Q 0 46 46 28"/>
          </g>

          <!-- Central Purple Pentagon Crest with Gold Bezel & Stylized White D -->
          <path d="${centerPent}" fill="#581C87" stroke="url(#seamGold)" stroke-width="4.5"/>
          <path d="M -8 -8 L 3 -8 C 11 -8 12 4 3 7 L -9 9 L -5 2 L 2 2 C 5 2 5 -3 1 -3 L -6 -3 Z" fill="#FFFFFF"/>

          <!-- 3D Spherical Specular & Rim Lighting -->
          <circle cx="0" cy="0" r="56" fill="url(#sphereLight)"/>
        </g>
        <circle cx="0" cy="0" r="55.2" fill="none" stroke="url(#seamGold)" stroke-width="2.2"/>
      </g>
    </g>

    <!-- Center Tall Ultra-Condensed VS -->
    <g transform="translate(600, 355) scale(0.76, 1.48)">
      <text x="0" y="52" text-anchor="middle" font-family="Anton" font-size="148" fill="#F8FAFC" letter-spacing="-2">VS</text>
    </g>

    <!-- Bottom Center Caption: REP YOUR SIDE / SELECCIÓN -->
    <text x="600" y="598" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="15.5" fill="#F1F5F9" letter-spacing="1.6">REP YOUR SIDE</text>
    <text x="600" y="619" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="15.5" fill="#E2E8F0" letter-spacing="1.6">/ SELECCIÓN</text>

    <!-- Bottom Right Bold Condensed Match Code: CRO VS GHA -->
    <g transform="translate(1154, 626) scale(0.86, 1.15)">
      <text x="0" y="0" text-anchor="end" font-family="Anton" font-size="58" letter-spacing="0.5">
        <tspan fill="#F8FAFC">${leftCode} </tspan><tspan fill="#B8F800" font-size="52">VS</tspan><tspan fill="#F8FAFC"> ${rightCode}</tspan>
      </text>
    </g>
  </svg>`;
}

const MATCHES = [
  { slug: 'world-cup-2026-ghana-vs-croatia-june27', leftCode: 'CRO', rightCode: 'GHA' },
  { slug: 'wc2026-ghana-vs-panama-june-17', leftCode: 'GHA', rightCode: 'PAN' },
  { slug: 'wc2026-england-vs-ghana-june-23', leftCode: 'ENG', rightCode: 'GHA' },
  { slug: 'wc2026-colombia-vs-ghana-july-04', leftCode: 'COL', rightCode: 'GHA' },
  { slug: 'wc2026-england-vs-croatia-june-17', leftCode: 'ENG', rightCode: 'CRO' },
  { slug: 'wc2026-argentina-vs-algeria-june-16', leftCode: 'ARG', rightCode: 'ALG' },
  { slug: 'wc2026-argentina-vs-cape-verde-july-03', leftCode: 'ARG', rightCode: 'CPV' },
  { slug: 'wc2026-argentina-vs-egypt-july-07', leftCode: 'ARG', rightCode: 'EGY' },
  { slug: 'wc2026-belgium-vs-iran-june-21', leftCode: 'BEL', rightCode: 'IRN' },
  { slug: 'wc2026-brazil-vs-haiti-june-19', leftCode: 'BRA', rightCode: 'HAI' },
  { slug: 'wc2026-canada-vs-qatar-june-18', leftCode: 'CAN', rightCode: 'QAT' },
  { slug: 'wc2026-czechia-vs-south-africa-june-18', leftCode: 'CZE', rightCode: 'RSA' },
  { slug: 'wc2026-ecuador-vs-curacao-june-20', leftCode: 'ECU', rightCode: 'CUW' },
  { slug: 'wc2026-france-vs-senegal-june-16', leftCode: 'FRA', rightCode: 'SEN' },
  { slug: 'wc2026-germany-vs-ivory-coast-june-20', leftCode: 'GER', rightCode: 'CIV' },
  { slug: 'wc2026-mexico-vs-south-korea-june-18', leftCode: 'MEX', rightCode: 'KOR' },
  { slug: 'wc2026-netherlands-vs-sweden-june-20', leftCode: 'NED', rightCode: 'SWE' },
  { slug: 'wc2026-new-zealand-vs-egypt-june-21', leftCode: 'NZL', rightCode: 'EGY' },
  { slug: 'wc2026-portugal-vs-dr-congo-june-17', leftCode: 'POR', rightCode: 'COD' },
  { slug: 'wc2026-scotland-vs-morocco-june-19', leftCode: 'SCO', rightCode: 'MAR' },
  { slug: 'wc2026-spain-vs-portugal-july-06', leftCode: 'ESP', rightCode: 'POR' },
  { slug: 'wc2026-spain-vs-saudi-arabia-june-21', leftCode: 'ESP', rightCode: 'KSA' },
  { slug: 'wc2026-switzerland-vs-bosnia-june-18', leftCode: 'SUI', rightCode: 'BIH' },
  { slug: 'wc2026-turkey-vs-paraguay-june-19', leftCode: 'TUR', rightCode: 'PAR' },
  { slug: 'wc2026-uruguay-vs-cape-verde-june-21', leftCode: 'URU', rightCode: 'CPV' },
  { slug: 'wc2026-usa-vs-australia-june-19', leftCode: 'USA', rightCode: 'AUS' },
];

console.log('Synthesizing painted street-art canvas & chenille wool patches for 26 World Cup matches...');
const baseCanvasTemplate = buildPaintedCanvasBuffer();

// Cache rasterized 340x340 flag buffers so shared countries only rasterize once
const flagBufferCache = new Map();
async function getFlagBuffer(code) {
  if (!flagBufferCache.has(code)) {
    const svg = buildFlagSvg(code);
    const { data } = await sharp(Buffer.from(svg))
      .resize(340, 340)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    flagBufferCache.set(code, data);
  }
  return flagBufferCache.get(code);
}

for (const match of MATCHES) {
  const frameBuf = Buffer.from(baseCanvasTemplate);
  const leftPatch = await getFlagBuffer(match.leftCode);
  const rightPatch = await getFlagBuffer(match.rightCode);

  compositeGoldHexFrameAndPatch(frameBuf, leftPatch, 340, 326, 355);
  compositeGoldHexFrameAndPatch(frameBuf, rightPatch, 340, 874, 355);

  const overlaySvg = buildTypographyAndBallOverlaySvg(match);
  const outPath = path.join(MATCHES_DIR, `${match.slug}.jpg`);

  await sharp(frameBuf, { raw: { width: W, height: H, channels: 4 } })
    .composite([{ input: Buffer.from(overlaySvg), top: 0, left: 0 }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(outPath);
}
console.log(`Generated ${MATCHES.length} tactile chenille-patch World Cup 2026 match posters in public/images/matches/`);
