module.exports = [
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:fs [external] (node:fs, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[project]/src/app/[category]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CategoryPage,
    "dynamic",
    ()=>dynamic,
    "generateMetadata",
    ()=>generateMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bookmark.mjs [app-rsc] (ecmascript) <export default as Bookmark>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2d$business$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__BriefcaseBusiness$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/briefcase-business.mjs [app-rsc] (ecmascript) <export default as BriefcaseBusiness>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/compass.mjs [app-rsc] (ecmascript) <export default as Compass>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$earth$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/earth.mjs [app-rsc] (ecmascript) <export default as Globe2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs [app-rsc] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lightbulb.mjs [app-rsc] (ecmascript) <export default as Lightbulb>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sprout$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sprout$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sprout.mjs [app-rsc] (ecmascript) <export default as Sprout>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/categories.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$heading$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-heading.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$opportunity$2d$browser$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/opportunity-browser.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$info$2d$pages$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/info-pages.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/newsletter.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$growth$2d$courses$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/growth-courses.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
const dynamic = 'force-dynamic';
async function generateMetadata({ params }) {
    const { category } = await params;
    const cat = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCategory"])(category);
    const title = cat?.label || (Object.hasOwn(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$info$2d$pages$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoPageTitles"], category) ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$info$2d$pages$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoPageTitles"][category] : undefined) || (category === 'saved' ? 'Saved shortlist' : 'Explore all opportunities');
    const description = cat?.description || 'Browse verified jobs, scholarships, international study programmes, and World Cup 2026 country guides for African youth.';
    return {
        title,
        description,
        openGraph: {
            title: `${title} | Future Finder`,
            description,
            type: 'website'
        }
    };
}
async function CategoryPage({ params, searchParams }) {
    const { category: slug } = await params;
    const query = await searchParams;
    const text = (value)=>Array.isArray(value) ? value[0] || '' : value || '';
    if (Object.hasOwn(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$info$2d$pages$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoPageTitles"], slug)) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$info$2d$pages$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["InfoPage"], {
        kind: slug,
        subject: text(query.subject)
    }, void 0, false, {
        fileName: "[project]/src/app/[category]/page.tsx",
        lineNumber: 36,
        columnNumber: 51
    }, this);
    if (slug === 'saved') {
        const items = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getOpportunities"])();
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$heading$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PageHeading"], {
                    title: "Your saved shortlist",
                    label: "Saved shortlist",
                    eyebrow: "PRIVATE TO THIS BROWSER",
                    description: "Your bookmarked opportunities and private application checklists—stored locally on your device with zero account required.",
                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__["Bookmark"], {}, void 0, false, {
                        fileName: "[project]/src/app/[category]/page.tsx",
                        lineNumber: 47,
                        columnNumber: 17
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/[category]/page.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "browse-section",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "container",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$opportunity$2d$browser$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SavedBrowser"], {
                            items: items
                        }, void 0, false, {
                            fileName: "[project]/src/app/[category]/page.tsx",
                            lineNumber: 51,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/[category]/page.tsx",
                        lineNumber: 50,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/[category]/page.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/[category]/page.tsx",
            lineNumber: 41,
            columnNumber: 7
        }, this);
    }
    const category = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCategory"])(slug);
    if (!category && slug !== 'opportunities') (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const items = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getOpportunities"])(category?.slug);
    const icons = [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2d$business$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__BriefcaseBusiness$3e$__["BriefcaseBusiness"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$earth$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe2$3e$__["Globe2"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__["Lightbulb"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sprout$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sprout$3e$__["Sprout"]
    ];
    const Icon = category ? icons[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["categories"].findIndex((item)=>item.slug === category.slug)] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__["Compass"];
    const initialCategory = category?.slug || ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCategory"])(text(query.category)) ? text(query.category) : '');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$heading$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PageHeading"], {
                title: category?.label || 'Explore all 154 opportunities',
                label: category?.label || 'All opportunities',
                description: category?.description || 'Filter across jobs, scholarships, study abroad programmes, startup grants, and World Cup 2026 country study guides.',
                eyebrow: category ? 'VERIFIED PATHWAYS' : 'COMPLETE OPPORTUNITY DIRECTORY',
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {}, void 0, false, {
                    fileName: "[project]/src/app/[category]/page.tsx",
                    lineNumber: 72,
                    columnNumber: 15
                }, this),
                color: category?.color || 'blue'
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/page.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            slug === 'growth-mindset' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$growth$2d$courses$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GrowthCoursesCatalog"], {}, void 0, false, {
                fileName: "[project]/src/app/[category]/page.tsx",
                lineNumber: 75,
                columnNumber: 37
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "browse-section",
                id: slug === 'growth-mindset' ? 'growth-articles' : undefined,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container",
                    children: [
                        slug === 'growth-mindset' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "section-heading",
                            style: {
                                marginBottom: 22
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "eyebrow",
                                        children: "FELLOWSHIPS, CHALLENGES & ESSAY GUIDES"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/[category]/page.tsx",
                                        lineNumber: 81,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: [
                                            "Growth Mindset Programmes & Guides",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "heading-dot",
                                                children: "."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/[category]/page.tsx",
                                                lineNumber: 82,
                                                columnNumber: 55
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/[category]/page.tsx",
                                        lineNumber: 82,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Explore leadership residencies, AI competitions, mentorship programmes, and step-by-step application guides."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/[category]/page.tsx",
                                        lineNumber: 83,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/[category]/page.tsx",
                                lineNumber: 80,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/[category]/page.tsx",
                            lineNumber: 79,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$opportunity$2d$browser$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OpportunityBrowser"], {
                            items: items,
                            initialQuery: text(query.q),
                            initialCategory: initialCategory,
                            initialClosingSoon: text(query.closing) === '14'
                        }, JSON.stringify([
                            slug,
                            text(query.q),
                            initialCategory,
                            text(query.closing)
                        ]), false, {
                            fileName: "[project]/src/app/[category]/page.tsx",
                            lineNumber: 87,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/[category]/page.tsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/page.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Newsletter"], {}, void 0, false, {
                fileName: "[project]/src/app/[category]/page.tsx",
                lineNumber: 96,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/[category]/page.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/[category]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/[category]/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/components/growth-courses.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CourseCard",
    ()=>CourseCard,
    "GrowthCoursesCatalog",
    ()=>GrowthCoursesCatalog,
    "GrowthMindsetHomeSection",
    ()=>GrowthMindsetHomeSection
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const CourseCard = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call CourseCard() from the server but CourseCard is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/growth-courses.tsx", "CourseCard");
const GrowthCoursesCatalog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call GrowthCoursesCatalog() from the server but GrowthCoursesCatalog is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/growth-courses.tsx", "GrowthCoursesCatalog");
const GrowthMindsetHomeSection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call GrowthMindsetHomeSection() from the server but GrowthMindsetHomeSection is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/growth-courses.tsx", "GrowthMindsetHomeSection");
}),
"[project]/src/components/growth-courses.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$growth$2d$courses$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/growth-courses.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$growth$2d$courses$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/components/info-pages.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InfoPage",
    ()=>InfoPage,
    "infoPageTitles",
    ()=>infoPageTitles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-rsc] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.mjs [app-rsc] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-rsc] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-rsc] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$heading$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-heading.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$public$2d$form$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/public-form.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/newsletter.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/contact.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
const infoPageTitles = {
    contact: 'Get in touch',
    submit: 'Share an opportunity',
    privacy: 'Privacy policy',
    newsletter: 'Good things, delivered'
};
function InfoPage({ kind, subject = '' }) {
    if (kind === 'newsletter') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$heading$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PageHeading"], {
                title: "Good things, delivered",
                label: "Newsletter",
                description: "A little less searching. A little more discovering. Ask our team about email updates, or follow the community channel.",
                eyebrow: "YOUR NEXT CHAPTER, IN YOUR INBOX",
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {}, void 0, false, {
                    fileName: "[project]/src/components/info-pages.tsx",
                    lineNumber: 11,
                    columnNumber: 284
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/info-pages.tsx",
                lineNumber: 11,
                columnNumber: 39
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Newsletter"], {
                standalone: true
            }, void 0, false, {
                fileName: "[project]/src/components/info-pages.tsx",
                lineNumber: 11,
                columnNumber: 296
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/info-pages.tsx",
        lineNumber: 11,
        columnNumber: 37
    }, this);
    if (kind === 'contact') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$heading$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PageHeading"], {
                title: "Good things start with a hello",
                label: "Contact",
                description: "Questions, ideas, or a possibility we should know about? Our door is open.",
                eyebrow: "LET’S CONNECT",
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {}, void 0, false, {
                    fileName: "[project]/src/components/info-pages.tsx",
                    lineNumber: 13,
                    columnNumber: 192
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/info-pages.tsx",
                lineNumber: 13,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "info-section",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container info-grid",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "info-copy",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "eyebrow",
                                    children: "WE’RE GLAD YOU’RE HERE."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/info-pages.tsx",
                                    lineNumber: 14,
                                    columnNumber: 103
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: [
                                        "Let’s make something",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 14,
                                            columnNumber: 183
                                        }, this),
                                        "good happen."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/info-pages.tsx",
                                    lineNumber: 14,
                                    columnNumber: 159
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Get in touch about a partnership, ask a question, or let us know if a listing needs an update. Your feedback helps make Future Finder better for everyone."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/info-pages.tsx",
                                    lineNumber: 14,
                                    columnNumber: 206
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "contact-card",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: "Prefer email?"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 14,
                                            columnNumber: 397
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["contactEmail"]}`,
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["contactEmail"]
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 14,
                                            columnNumber: 419
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "For opportunities, partnerships, and everything in between."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 14,
                                            columnNumber: 472
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/info-pages.tsx",
                                    lineNumber: 14,
                                    columnNumber: 367
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "contact-card",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: "Want to get involved?"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 14,
                                            columnNumber: 574
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Help someone find their next chapter—by sharing an opportunity or joining our volunteer community."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 14,
                                            columnNumber: 604
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            className: "text-link",
                                            href: "/volunteer",
                                            children: [
                                                "Explore volunteering ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                    size: 14
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/info-pages.tsx",
                                                    lineNumber: 14,
                                                    columnNumber: 776
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 14,
                                            columnNumber: 709
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/info-pages.tsx",
                                    lineNumber: 14,
                                    columnNumber: 544
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/info-pages.tsx",
                            lineNumber: 14,
                            columnNumber: 76
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$public$2d$form$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PublicForm"], {
                            kind: "contact",
                            initialSubject: subject
                        }, void 0, false, {
                            fileName: "[project]/src/components/info-pages.tsx",
                            lineNumber: 14,
                            columnNumber: 821
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/info-pages.tsx",
                    lineNumber: 14,
                    columnNumber: 39
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/info-pages.tsx",
                lineNumber: 14,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/info-pages.tsx",
        lineNumber: 12,
        columnNumber: 34
    }, this);
    if (kind === 'submit') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$heading$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PageHeading"], {
                title: "Your opportunity. Someone’s next chapter",
                label: "Share an opportunity",
                description: "Know about a job, scholarship, programme, or resource that could change someone’s path? Let’s share it.",
                eyebrow: "GOOD OPPORTUNITIES DESERVE TO BE FOUND",
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {}, void 0, false, {
                    fileName: "[project]/src/components/info-pages.tsx",
                    lineNumber: 17,
                    columnNumber: 269
                }, this),
                color: "orange"
            }, void 0, false, {
                fileName: "[project]/src/components/info-pages.tsx",
                lineNumber: 17,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "info-section",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container info-grid",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "info-copy",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "eyebrow",
                                    children: "OPEN A DOOR FOR SOMEONE."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/info-pages.tsx",
                                    lineNumber: 18,
                                    columnNumber: 103
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: [
                                        "A little sharing.",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 18,
                                            columnNumber: 181
                                        }, this),
                                        "A world of possibility."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/info-pages.tsx",
                                    lineNumber: 18,
                                    columnNumber: 160
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "We welcome genuine, accessible opportunities for African youth from organisations, universities, employers, and our community."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/info-pages.tsx",
                                    lineNumber: 18,
                                    columnNumber: 215
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                    className: "submission-steps",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "01"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/info-pages.tsx",
                                                    lineNumber: 18,
                                                    columnNumber: 385
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            children: "Share the details"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/info-pages.tsx",
                                                            lineNumber: 18,
                                                            columnNumber: 405
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: "Include a clear title, an official application link, and the eligibility requirements and deadline."
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/info-pages.tsx",
                                                            lineNumber: 18,
                                                            columnNumber: 439
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/info-pages.tsx",
                                                    lineNumber: 18,
                                                    columnNumber: 400
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 18,
                                            columnNumber: 381
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "02"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/info-pages.tsx",
                                                    lineNumber: 18,
                                                    columnNumber: 560
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            children: "Review and send your email"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/info-pages.tsx",
                                                            lineNumber: 18,
                                                            columnNumber: 580
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: "The form prepares an email draft. Review it and send it from your own email app. Nothing is submitted automatically."
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/info-pages.tsx",
                                                            lineNumber: 18,
                                                            columnNumber: 623
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/info-pages.tsx",
                                                    lineNumber: 18,
                                                    columnNumber: 575
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 18,
                                            columnNumber: 556
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "03"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/info-pages.tsx",
                                                    lineNumber: 18,
                                                    columnNumber: 761
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            children: "We’ll take a closer look"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/info-pages.tsx",
                                                            lineNumber: 18,
                                                            columnNumber: 781
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: "Our team reviews opportunities received by email before deciding whether to publish them."
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/info-pages.tsx",
                                                            lineNumber: 18,
                                                            columnNumber: 822
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/info-pages.tsx",
                                                    lineNumber: 18,
                                                    columnNumber: 776
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 18,
                                            columnNumber: 757
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/info-pages.tsx",
                                    lineNumber: 18,
                                    columnNumber: 348
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "contact-card",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: "A quick note"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 18,
                                            columnNumber: 964
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "We don’t accept misleading listings, payment-to-apply schemes, or requests for sensitive personal data. Sending an opportunity does not guarantee publication."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 18,
                                            columnNumber: 985
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            className: "text-link",
                                            href: "/about#review",
                                            children: [
                                                "How we review listings ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                    size: 14
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/info-pages.tsx",
                                                    lineNumber: 18,
                                                    columnNumber: 1222
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/info-pages.tsx",
                                            lineNumber: 18,
                                            columnNumber: 1150
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/info-pages.tsx",
                                    lineNumber: 18,
                                    columnNumber: 934
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/info-pages.tsx",
                            lineNumber: 18,
                            columnNumber: 76
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$public$2d$form$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PublicForm"], {
                            kind: "submit"
                        }, void 0, false, {
                            fileName: "[project]/src/components/info-pages.tsx",
                            lineNumber: 18,
                            columnNumber: 1267
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/info-pages.tsx",
                    lineNumber: 18,
                    columnNumber: 39
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/info-pages.tsx",
                lineNumber: 18,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/info-pages.tsx",
        lineNumber: 16,
        columnNumber: 33
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$heading$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PageHeading"], {
                title: "Your privacy matters",
                label: "Privacy policy",
                description: "A simple explanation of what stays in your browser, what happens when you contact us, and the choices you have.",
                eyebrow: "TRANSPARENCY, ALWAYS",
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {}, void 0, false, {
                    fileName: "[project]/src/components/info-pages.tsx",
                    lineNumber: 21,
                    columnNumber: 233
                }, this),
                color: "green"
            }, void 0, false, {
                fileName: "[project]/src/components/info-pages.tsx",
                lineNumber: 21,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "info-section",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "prose-page",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "A website without a database"
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 23,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Opportunity listings are read from published content files. This website does not keep a database of visitors, saved opportunities, volunteer applications, newsletter requests, or contact submissions. You do not need an account to browse."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 23,
                                columnNumber: 44
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Your saved opportunities"
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 24,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Bookmarks are stored only in this browser’s local storage. They contain the identifiers of the opportunities you save, not your name or email address. They are not sent to our server or synced between devices. Tabs using the same browser and website share the same saved list."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 24,
                                columnNumber: 40
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "You can remove a bookmark at any time. Clearing this website’s browser data also removes your saved list. If your browser blocks local storage, browsing still works, but bookmarks cannot be saved."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 24,
                                columnNumber: 323
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Application checklists and calendar reminders"
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 25,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Each application checklist stores only the listing identifier and your own checked steps in this browser’s local storage. It is not sent to our server, does not submit an application, and is not verification that a provider received one. You can reset a checklist or clear site data to remove it. Checklist progress can appear beside your saved listings."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 25,
                                columnNumber: 61
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "For a fixed, unexpired date, you can request a calendar file generated from the public listing. It contains an all-day deadline event and a one-day-before reminder instruction. Your calendar app controls import and notifications. Confirm the provider’s date, closing time, and time zone; downloaded entries do not automatically update if details change."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 25,
                                columnNumber: 422
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Contact, volunteering, and opportunity-sharing forms"
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 26,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Form fields stay in the current page while you prepare an email. Preparing a draft does not send it to us or save it on our server. You can review, edit, or copy the draft. You must send it using your own email app to contact the team or apply to volunteer."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 26,
                                columnNumber: 68
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "A volunteer draft can include your name, email, country or location, chosen role, availability, relevant experience, motivation, and an optional portfolio link. These fields are not saved in browser storage or sent to an application endpoint."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 26,
                                columnNumber: 332
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "When you choose to open or send a draft, your email provider processes it under its own policies. The team may retain messages you actually send in its email inbox to review an opportunity or volunteer enquiry, or to respond to your message."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 26,
                                columnNumber: 581
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Newsletter requests"
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 27,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "The email-updates form prepares a request addressed to our team. It does not automatically subscribe you, store your email address on this website, or send a message. Send the request from your email app to ask about joining the newsletter."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 27,
                                columnNumber: 35
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "You can also follow our ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["communityChannelUrl"],
                                        target: "_blank",
                                        rel: "noreferrer",
                                        children: "WhatsApp community channel"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/info-pages.tsx",
                                        lineNumber: 27,
                                        columnNumber: 309
                                    }, this),
                                    ". WhatsApp’s terms and privacy policy apply when you use that service."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 27,
                                columnNumber: 282
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Cookies and hosting"
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 28,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "The current bookmarking feature uses local storage, not a visitor-identification cookie. We do not use an account or tracking cookie for saved opportunities. Like other websites, our hosting provider may process technical request information to deliver pages and maintain security."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 28,
                                columnNumber: 35
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Video guides and captions"
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 29,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Videos, posters, and English caption files are hosted with this website. Video files load when you open the player; there are no embedded third-party video players or video tracking cookies. The short guides are silent, with on-screen guidance, optional captions, and transcripts. Illustrative stock footage is credited in each player and is not a recording of the Future Finder team or programme participants."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 29,
                                columnNumber: 41
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "External websites and photography"
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 30,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Application links take you to third-party websites. Their terms and privacy policies apply once you leave Future Finder. Confirm eligibility, deadlines, and any charges directly with the provider before applying. Team portraits come from the project’s published team profiles. Other campus, student, and collaboration photos are illustrative unless otherwise stated."
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 30,
                                columnNumber: 49
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Your choices"
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 31,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "Control saved opportunities through the bookmark buttons or your browser’s site-data settings. Use the checklist reset button to clear an individual application plan. You can leave a form without sending it. For questions about an email you have sent, or a newsletter you have separately joined, contact ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["contactEmail"]}`,
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["contactEmail"]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/info-pages.tsx",
                                        lineNumber: 31,
                                        columnNumber: 335
                                    }, this),
                                    "."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 31,
                                columnNumber: 28
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Questions?"
                            }, void 0, false, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 32,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "We’re happy to help you understand how the site works. ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/contact",
                                        children: "Get in touch with our team"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/info-pages.tsx",
                                        lineNumber: 32,
                                        columnNumber: 84
                                    }, this),
                                    "."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/info-pages.tsx",
                                lineNumber: 32,
                                columnNumber: 26
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/info-pages.tsx",
                        lineNumber: 22,
                        columnNumber: 66
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/info-pages.tsx",
                    lineNumber: 22,
                    columnNumber: 39
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/info-pages.tsx",
                lineNumber: 22,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/info-pages.tsx",
        lineNumber: 20,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/components/newsletter.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Newsletter",
    ()=>Newsletter
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Newsletter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Newsletter() from the server but Newsletter is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/newsletter.tsx", "Newsletter");
}),
"[project]/src/components/newsletter.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/newsletter.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/components/opportunity-browser.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HomeJobs",
    ()=>HomeJobs,
    "OpportunityBrowser",
    ()=>OpportunityBrowser,
    "SavedBrowser",
    ()=>SavedBrowser
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const HomeJobs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call HomeJobs() from the server but HomeJobs is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/opportunity-browser.tsx", "HomeJobs");
const OpportunityBrowser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call OpportunityBrowser() from the server but OpportunityBrowser is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/opportunity-browser.tsx", "OpportunityBrowser");
const SavedBrowser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call SavedBrowser() from the server but SavedBrowser is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/opportunity-browser.tsx", "SavedBrowser");
}),
"[project]/src/components/opportunity-browser.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$opportunity$2d$browser$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/opportunity-browser.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$opportunity$2d$browser$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/components/page-heading.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PageHeading",
    ()=>PageHeading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-rsc] (ecmascript) <export default as ChevronRight>");
;
;
;
function PageHeading({ title, description, label, eyebrow = 'A WORLD OF POSSIBILITY', icon, color = 'pink' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "page-hero",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "breadcrumb",
                    "aria-label": "Breadcrumb",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            children: "Home"
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-heading.tsx",
                            lineNumber: 6,
                            columnNumber: 120
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {}, void 0, false, {
                            fileName: "[project]/src/components/page-heading.tsx",
                            lineNumber: 6,
                            columnNumber: 146
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-current": "page",
                            children: label || title
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-heading.tsx",
                            lineNumber: 6,
                            columnNumber: 162
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/page-heading.tsx",
                    lineNumber: 6,
                    columnNumber: 68
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "page-hero-row",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "eyebrow",
                                    children: eyebrow
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-heading.tsx",
                                    lineNumber: 6,
                                    columnNumber: 253
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    children: [
                                        title,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "heading-dot",
                                            children: "."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-heading.tsx",
                                            lineNumber: 6,
                                            columnNumber: 306
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-heading.tsx",
                                    lineNumber: 6,
                                    columnNumber: 295
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: description
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-heading.tsx",
                                    lineNumber: 6,
                                    columnNumber: 349
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-heading.tsx",
                            lineNumber: 6,
                            columnNumber: 248
                        }, this),
                        icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `page-hero-icon ${color}`,
                            children: icon
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-heading.tsx",
                            lineNumber: 6,
                            columnNumber: 384
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/page-heading.tsx",
                    lineNumber: 6,
                    columnNumber: 217
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/page-heading.tsx",
            lineNumber: 6,
            columnNumber: 41
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/page-heading.tsx",
        lineNumber: 6,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/components/public-form.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PublicForm",
    ()=>PublicForm
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const PublicForm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call PublicForm() from the server but PublicForm is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/public-form.tsx", "PublicForm");
}),
"[project]/src/components/public-form.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$public$2d$form$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/public-form.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$public$2d$form$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/lib/article-images.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isWorldCupArticle",
    ()=>isWorldCupArticle,
    "resolveArticleImage",
    ()=>resolveArticleImage
]);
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
    'wc2026-usa-vs-australia-june-19'
]);
function isWorldCupArticle(slug, title = '') {
    return MATCH_SLUGS.has(slug) || /world cup 2026/i.test(title) && /\bvs\b/i.test(title);
}
function resolveArticleImage(params) {
    const { slug, title, category, explicitImage } = params;
    const cleanTitle = title.replace(/^\[CLOSED\]\s*/i, '').trim();
    if (explicitImage && explicitImage.startsWith('/')) {
        return {
            image: explicitImage,
            imageAlt: `Official programme visual for ${cleanTitle}`
        };
    }
    if (MATCH_SLUGS.has(slug)) {
        const matchup = cleanTitle.split(/[—–:|]/)[0].trim();
        return {
            image: `/images/matches/${slug}.jpg`,
            imageAlt: `${matchup} — World Cup 2026 hexagonal flag crest match artwork`
        };
    }
    return {
        image: `/images/opportunities/${category}-${slug}.jpg`,
        imageAlt: `Featured cover banner for ${cleanTitle}`
    };
}
}),
"[project]/src/lib/categories.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applicationStatus",
    ()=>applicationStatus,
    "categories",
    ()=>categories,
    "deadlineDays",
    ()=>deadlineDays,
    "formatDeadline",
    ()=>formatDeadline,
    "getCategory",
    ()=>getCategory,
    "isClosed",
    ()=>isClosed,
    "isClosingSoon",
    ()=>isClosingSoon,
    "parseCalendarDate",
    ()=>parseCalendarDate,
    "shortLocation",
    ()=>shortLocation
]);
const categories = [
    {
        slug: 'jobs',
        label: 'Jobs & internships',
        navLabel: 'Jobs',
        short: 'Build your career',
        description: 'Your next career move starts here. Explore jobs, graduate programmes, and internships across Africa and beyond.',
        color: 'blue',
        icon: 'briefcase'
    },
    {
        slug: 'scholarships',
        label: 'Scholarships',
        navLabel: 'Scholarships',
        short: 'Fund your education',
        description: 'Big dreams deserve a little support. Find fully funded and partial scholarships for your next chapter.',
        color: 'green',
        icon: 'graduation'
    },
    {
        slug: 'study-abroad',
        label: 'Study abroad',
        navLabel: 'Study Abroad',
        short: 'Expand your horizons',
        description: 'A world of learning is waiting. Discover international study programmes, exchanges, and university opportunities.',
        color: 'purple',
        icon: 'globe'
    },
    {
        slug: 'entrepreneurship',
        label: 'Entrepreneurship',
        navLabel: 'Entrepreneurship',
        short: 'Bring your ideas to life',
        description: 'Turn your big idea into something real. Explore funding, accelerators, and fellowships for African entrepreneurs.',
        color: 'orange',
        icon: 'lightbulb'
    },
    {
        slug: 'growth-mindset',
        label: 'Growth mindset & courses',
        navLabel: 'Growth Mindset',
        short: 'Generation Ghana & Cisco',
        description: 'Build job-ready skills with 54 verified Free & Paid courses from Generation Ghana, One Million Coders, Cisco Networking Academy (NetAcad), Google, IBM, AWS, Microsoft, Harvard CS50, and ALX Africa—plus leadership fellowships and career guides.',
        color: 'pink',
        icon: 'sprout'
    }
];
function getCategory(slug) {
    return categories.find((category)=>category.slug === slug);
}
function parseCalendarDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? date : null;
}
function deadlineDays(deadline, now = new Date()) {
    const date = parseCalendarDate(deadline);
    if (!date || !Number.isFinite(now.getTime())) return null;
    const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    return Math.round((date.getTime() - today) / 86_400_000);
}
function isClosed(opportunity, now = new Date()) {
    if (opportunity.expired) return true;
    const days = deadlineDays(opportunity.deadline, now);
    return days !== null && days < 0;
}
function isClosingSoon(opportunity, now = new Date(), withinDays = 14) {
    const days = deadlineDays(opportunity.deadline, now);
    return !opportunity.expired && days !== null && days >= 0 && days <= withinDays;
}
function applicationStatus(opportunity, now = new Date()) {
    const days = deadlineDays(opportunity.deadline, now);
    if (isClosed(opportunity, now)) return {
        state: 'closed',
        label: 'Applications closed',
        days
    };
    if (days === 0) return {
        state: 'closing-soon',
        label: 'Deadline today',
        days
    };
    if (days === 1) return {
        state: 'closing-soon',
        label: 'Deadline tomorrow',
        days
    };
    if (days !== null && days <= 14) return {
        state: 'closing-soon',
        label: `Deadline in ${days} days`,
        days
    };
    if (days !== null) return {
        state: 'upcoming',
        label: 'Deadline ahead',
        days
    };
    if (/rolling|ongoing|open until filled/i.test(opportunity.deadline)) return {
        state: 'rolling',
        label: 'Rolling · check source',
        days
    };
    return {
        state: 'unconfirmed',
        label: 'Check availability',
        days
    };
}
function formatDeadline(deadline) {
    const date = parseCalendarDate(deadline);
    if (!date) return deadline || 'Deadline not listed';
    return new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC'
    }).format(date);
}
function shortLocation(location) {
    if (/remote|online/i.test(location)) return 'Remote · Worldwide';
    if (/ghana/i.test(location)) return /accra/i.test(location) ? 'Accra, Ghana' : 'Ghana';
    if (location.length > 40) return /africa/i.test(location) ? 'Across Africa' : 'Multiple locations';
    return location;
}
}),
"[project]/src/lib/contact.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "communityChannelUrl",
    ()=>communityChannelUrl,
    "contactEmail",
    ()=>contactEmail,
    "createMailto",
    ()=>createMailto,
    "emailDraftText",
    ()=>emailDraftText
]);
const contactEmail = 'office.futurefinder@gmail.com';
const communityChannelUrl = 'https://whatsapp.com/channel/0029Vaz4lUtFMqrXJsFTCR3I';
function createMailto({ subject, body }) {
    const safeSubject = subject.replace(/[\r\n]+/g, ' ').trim().slice(0, 250);
    return `mailto:${contactEmail}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(body)}`;
}
function emailDraftText(draft) {
    return `To: ${contactEmail}\nSubject: ${draft.subject}\n\n${draft.body}`;
}
}),
"[project]/src/lib/content.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getOpportunities",
    ()=>getOpportunities,
    "getOpportunity",
    ()=>getOpportunity,
    "getWorldCupSpotlight",
    ()=>getWorldCupSpotlight,
    "selectFeatured",
    ()=>selectFeatured
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gray$2d$matter$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gray-matter/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/categories.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$article$2d$images$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/article-images.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const editorial = {
    'gcb-bank-eaglet-management-trainee-programme-2026': {
        displayTitle: 'Eaglet Management Trainee Programme',
        organization: 'GCB Bank',
        mark: 'GCB',
        kind: 'Graduate programme'
    },
    'gates-foundation-ai-fellow-africa-2027': {
        displayTitle: 'AI Fellow, Africa Regional Offices',
        organization: 'Gates Foundation',
        mark: 'GF',
        kind: 'Fellowship'
    },
    'gates-foundation-global-vacancies-2026': {
        displayTitle: 'Global Careers at the Gates Foundation',
        organization: 'Gates Foundation',
        mark: 'GF',
        kind: 'Multiple roles'
    },
    'wacsi-next-generation-internship-programme-2027': {
        displayTitle: 'Next Generation Internship Programme',
        organization: 'West Africa Civil Society Institute',
        mark: 'WAC',
        kind: 'Internship'
    },
    'nestle-management-trainee-programme-2026': {
        displayTitle: 'Global Management Trainee Programme',
        organization: 'Nestlé',
        mark: 'NES',
        kind: 'Graduate programme'
    },
    'orange-inspire-creative-program-alx-2026': {
        displayTitle: 'Orange Inspire Creative Internship',
        organization: 'ALX Ghana · Fidelity Bank & UNESCO',
        mark: 'ALX',
        kind: 'Internship'
    },
    'keymik-virtual-assistant-remote-2026': {
        displayTitle: 'Virtual / Administrative Assistant',
        organization: 'KeyMik',
        mark: 'KM',
        kind: 'Remote role'
    },
    'epiroc-ghana-graduate-trainee-program-2026': {
        displayTitle: 'Ghana Graduate Trainee Programme',
        organization: 'Epiroc',
        mark: 'EP',
        kind: 'Graduate programme'
    },
    'anglogold-ashanti-underground-mine-geologist-sunrise-dam-2026': {
        organization: 'AngloGold Ashanti',
        mark: 'AGA'
    },
    'jd-link-oil-filling-station-manager-2026': {
        displayTitle: 'Filling Station Manager',
        organization: 'JD Link Oil Company',
        mark: 'JDL'
    },
    'academic-city-lecturer-business-admin-2026': {
        displayTitle: 'Lecturer, Business & Entrepreneurship',
        organization: 'Academic City University',
        mark: 'ACU'
    },
    'academic-city-lecturer-materials-science-2026': {
        displayTitle: 'Lecturer, Materials Science & Engineering',
        organization: 'Academic City University',
        mark: 'ACU'
    },
    'sciences-po-mastercard-foundation-scholars-program-2027': {
        displayTitle: 'Mastercard Foundation Scholars Program',
        organization: 'Sciences Po, Paris',
        mark: 'SP'
    },
    'clarendon-fund-oxford-2026': {
        displayTitle: 'Clarendon Fund Scholarship',
        organization: 'University of Oxford',
        mark: 'OXF'
    },
    'commonwealth-shared-scholarship-uk-2026': {
        displayTitle: 'Commonwealth Shared Scholarship',
        organization: 'Commonwealth Scholarship Commission',
        mark: 'CSC'
    },
    'getfund-local-scholarship-2026-2027': {
        displayTitle: 'GETFund Local Scholarship 2026/2027',
        organization: 'Ghana Education Trust Fund',
        mark: 'GET'
    },
    'daad-in-country-in-region-scholarships-ghana-2027': {
        displayTitle: 'DAAD In-Country / In-Region Scholarships',
        organization: 'German Academic Exchange Service',
        mark: 'DAAD'
    },
    'wageningen-africa-scholarship-programme-2027': {
        displayTitle: 'Africa Scholarship Programme 2027/2028',
        organization: 'Wageningen University',
        mark: 'WUR'
    },
    'daad-leadership-for-africa-scholarship-2027': {
        displayTitle: 'Leadership for Africa Scholarship 2027',
        organization: 'German Academic Exchange Service',
        mark: 'DAAD'
    },
    'united-diplomats-global-assembly-2027': {
        displayTitle: 'United Diplomats Global Assembly 2027',
        organization: 'United Diplomats',
        mark: 'UD'
    },
    'jlmcf-ghana-fellowship-2027': {
        displayTitle: 'Jim Leech Mastercard Foundation Fellowship',
        organization: 'Queen’s University',
        mark: 'JL'
    },
    'tony-elumelu-foundation-entrepreneurship-program-2027': {
        displayTitle: 'Tony Elumelu Entrepreneurship Program',
        organization: 'Tony Elumelu Foundation',
        mark: 'TEF'
    },
    'post-growth-incubator-2026': {
        displayTitle: 'Post Growth Incubator Programme',
        organization: 'Post Growth Institute',
        mark: 'PGI'
    },
    'world-cup-2026-ghana-vs-croatia-june27': {
        displayTitle: 'Ghana vs Croatia — European Scholarships & Jobs',
        organization: 'FIFA World Cup 2026 · Group L',
        mark: 'WC26',
        kind: 'Match & Opportunities'
    },
    'wc2026-ghana-vs-panama-june-17': {
        displayTitle: 'Ghana vs Panama — Careers in Football & Sport',
        organization: 'FIFA World Cup 2026 · Group L',
        mark: 'WC26',
        kind: 'Match & Careers'
    },
    'wc2026-england-vs-ghana-june-23': {
        displayTitle: 'England vs Ghana — UK Scholarships for Ghanaians',
        organization: 'FIFA World Cup 2026 · Group L',
        mark: 'WC26',
        kind: 'Match & Scholarships'
    },
    'wc2026-colombia-vs-ghana-july-04': {
        displayTitle: 'Colombia vs Ghana — Round of 32 Special Guide',
        organization: 'FIFA World Cup 2026 · Knockout',
        mark: 'WC26',
        kind: 'Match & Guide'
    }
};
function organizationFromTitle(title, category, isMatch) {
    if (isMatch) return 'FIFA World Cup 2026 · Special Guide';
    const known = [
        [
            /Sciences Po/i,
            'Sciences Po'
        ],
        [
            /Mastercard/i,
            'Mastercard Foundation'
        ],
        [
            /Clarendon|Oxford/i,
            'University of Oxford'
        ],
        [
            /Cambridge/i,
            'University of Cambridge'
        ],
        [
            /Commonwealth/i,
            'Commonwealth Scholarship Commission'
        ],
        [
            /DAAD/i,
            'German Academic Exchange Service'
        ],
        [
            /Erasmus/i,
            'European Union'
        ],
        [
            /ETH Zurich/i,
            'ETH Zurich'
        ],
        [
            /EPFL/i,
            'EPFL Lausanne'
        ],
        [
            /Imperial College/i,
            'Imperial College London'
        ],
        [
            /Warwick/i,
            'University of Warwick'
        ],
        [
            /Geneva/i,
            'University of Geneva'
        ],
        [
            /Heidelberg/i,
            'Heidelberg University'
        ],
        [
            /Humboldt/i,
            'Humboldt Foundation'
        ],
        [
            /Heinrich Böll/i,
            'Heinrich Böll Foundation'
        ],
        [
            /Swedish Institute/i,
            'Swedish Institute'
        ],
        [
            /Münich|Munich/i,
            'TU Munich'
        ],
        [
            /Chevening/i,
            'UK Government'
        ],
        [
            /ARES/i,
            'ARES Belgium'
        ],
        [
            /Eiffel/i,
            'Campus France'
        ],
        [
            /Türkiye|Turkiye/i,
            'Türkiye Scholarships'
        ],
        [
            /GETFund/i,
            'Ghana Education Trust Fund'
        ],
        [
            /Rhodes/i,
            'Rhodes Trust'
        ],
        [
            /Wageningen/i,
            'Wageningen University'
        ],
        [
            /Holland|Netherlands/i,
            'Study in NL'
        ],
        [
            /Finland|EDUFI/i,
            'EDUFI Finland'
        ],
        [
            /OeAD|Austria/i,
            'OeAD Austria'
        ],
        [
            /Mandela Washington/i,
            'Young African Leaders Initiative'
        ],
        [
            /Yale/i,
            'Yale University'
        ],
        [
            /IREX/i,
            'IREX'
        ],
        [
            /Google/i,
            'Google'
        ]
    ];
    const match = known.find(([pattern])=>pattern.test(title));
    if (match) return match[1];
    const at = title.match(/\sat\s(.+?)(?:\s[—–]|$)/i)?.[1];
    if (at && at.length < 100) return at.split(',')[0].trim();
    const second = title.split(' — ')[1];
    if (category === 'jobs' && second && !/^(fully|funded|open to|global|multiple|worldwide|for |\d|ghana|nigeria|accra|remote)/i.test(second)) return second.split(',')[0].split('(')[0].trim();
    if (category === 'scholarships') return title.split(' — ')[0].replace(/\s+(?:Scholarship|Scholarships|Fellowship|Programme|Program).*$/i, '').trim();
    return category === 'growth-mindset' ? 'Future Finder Editorial' : 'Verified Opportunity';
}
function readSource() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["categories"].flatMap(({ slug: category })=>{
        const directory = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), 'content', category);
        if (!__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].existsSync(directory)) return [];
        return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].readdirSync(directory).filter((file)=>file.endsWith('.mdx')).map((file)=>{
            const { data, content } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gray$2d$matter$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].readFileSync(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(directory, file), 'utf8'));
            const slug = file.replace(/\.mdx$/, '');
            const title = String(data.title || slug).replace(/^\[CLOSED\]\s*/i, '');
            const isMatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$article$2d$images$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isWorldCupArticle"])(slug, title);
            const organization = organizationFromTitle(title, category, isMatch);
            const displayTitle = title.split(/\s[—–]\s/)[0].replace(/\s*\([^)]*\)\s*$/, '');
            const kind = isMatch ? 'Match & Opportunities' : /internship|intern\b/i.test(title) ? 'Internship' : /trainee|graduate programme/i.test(title) ? 'Graduate programme' : /fellow/i.test(title) ? 'Fellowship' : category === 'jobs' ? 'Full-time' : /fully funded/i.test(title + ' ' + data.benefit) ? 'Fully funded' : category === 'growth-mindset' ? 'Career & Growth' : 'Open programme';
            const explicitImage = typeof data.coverImage === 'string' && data.coverImage ? data.coverImage : typeof data.thumbnail === 'string' && data.thumbnail ? data.thumbnail : undefined;
            const resolvedMedia = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$article$2d$images$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveArticleImage"])({
                slug,
                title,
                category,
                explicitImage
            });
            return {
                slug,
                category,
                title,
                displayTitle,
                organization,
                mark: isMatch ? 'WC26' : organization.split(' ').slice(0, 2).map((word)=>word[0]).join('').toUpperCase(),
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
                ...editorial[slug]
            };
        });
    });
}
let cachedSource;
function getSource() {
    if ("TURBOPACK compile-time truthy", 1) return readSource();
    //TURBOPACK unreachable
    ;
}
async function getOpportunities(category) {
    return getSource().filter((item)=>!category || item.category === category).map((item)=>({
            ...item,
            content: ''
        })).sort((a, b)=>b.date.localeCompare(a.date));
}
async function getOpportunity(slug) {
    return getSource().find((item)=>item.slug === slug);
}
async function getWorldCupSpotlight(limit = 26) {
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
        'wc2026-scotland-vs-morocco-june-19'
    ];
    return getSource().filter((item)=>item.isMatchPreview).map((item)=>({
            ...item,
            content: ''
        })).sort((a, b)=>{
        const ai = priority.indexOf(a.slug);
        const bi = priority.indexOf(b.slug);
        return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi) || b.date.localeCompare(a.date);
    }).slice(0, limit);
}
function selectFeatured(items, category, limit = 3) {
    const priorities = {
        jobs: [
            'nestle-management-trainee-programme-2026',
            'gates-foundation-global-vacancies-2026',
            'orange-inspire-creative-program-alx-2026',
            'gcb-bank-eaglet-management-trainee-programme-2026',
            'gates-foundation-ai-fellow-africa-2027',
            'wacsi-next-generation-internship-programme-2027'
        ],
        scholarships: [
            'sciences-po-mastercard-foundation-scholars-program-2027',
            'clarendon-fund-oxford-2026',
            'commonwealth-shared-scholarship-uk-2026'
        ],
        'growth-mindset': [
            'world-cup-2026-ghana-vs-croatia-june27',
            'mandela-washington-fellowship-2027',
            'yale-world-fellows-program-2027',
            'how-to-write-scholarship-essay'
        ]
    };
    return items.filter((item)=>item.category === category).sort((a, b)=>{
        const closedDiff = Number((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isClosed"])(a)) - Number((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isClosed"])(b));
        if (closedDiff) return closedDiff;
        const order = priorities[category] || [];
        const ai = order.indexOf(a.slug);
        const bi = order.indexOf(b.slug);
        return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi) || b.date.localeCompare(a.date);
    }).slice(0, limit);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1cl9mi2z0kvak._.js.map