module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/images/[...path]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
const dynamic = 'force-dynamic';
function escapeXml(value) {
    return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}
function GET(_request, { params }) {
    return params.then(({ path })=>{
        const fileName = path.at(-1)?.replace(/\.(jpg|jpeg|png|webp)$/i, '') || 'future-finder';
        const folder = path[0] || '';
        const label = folder === 'team' ? 'Future Finder Team' : folder === 'matches' ? 'World Cup 2026' : folder === 'events' ? 'Events' : folder === 'courses' ? 'Courses' : folder === 'seasonal' ? 'Future Finder' : 'Opportunity';
        const title = escapeXml(label);
        const subtitle = escapeXml(fileName.replace(/[-_]/g, ' ').replace(/\b\w/g, (letter)=>letter.toUpperCase()));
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
                'Cache-Control': 'public, max-age=3600'
            }
        });
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0ycxxjvzlhfb2._.js.map