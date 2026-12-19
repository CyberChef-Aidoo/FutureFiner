module.exports = [
"[project]/src/components/application-plan.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ApplicationPlan",
    ()=>ApplicationPlan,
    "ApplicationProgressBadge",
    ()=>ApplicationProgressBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$checks$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListChecks$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/list-checks.mjs [app-ssr] (ecmascript) <export default as ListChecks>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [app-ssr] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/application-plan.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
const serverSnapshot = ()=>null;
function useApplicationPlan(slug) {
    const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicationPlanKey"])(slug);
    const snapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        try {
            return window.localStorage.getItem(key) || '[]';
        } catch  {
            return '[]';
        }
    }, [
        key
    ]);
    const subscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((notify)=>{
        const onStorage = (event)=>{
            if (event.key === key || event.key === null) notify();
        };
        const onChange = (event)=>{
            if (event instanceof CustomEvent && event.detail?.key === key) notify();
        };
        window.addEventListener('storage', onStorage);
        window.addEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planChangedEvent"], onChange);
        return ()=>{
            window.removeEventListener('storage', onStorage);
            window.removeEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planChangedEvent"], onChange);
        };
    }, [
        key
    ]);
    const raw = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, snapshot, serverSnapshot);
    const completed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseApplicationPlan"])(raw);
    function toggle(id) {
        const current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseApplicationPlan"])(window.localStorage.getItem(key));
        const next = current.includes(id) ? current.filter((step)=>step !== id) : [
            ...current,
            id
        ];
        window.localStorage.setItem(key, JSON.stringify(next));
        window.dispatchEvent(new CustomEvent(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planChangedEvent"], {
            detail: {
                key
            }
        }));
    }
    function reset() {
        window.localStorage.removeItem(key);
        window.dispatchEvent(new CustomEvent(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planChangedEvent"], {
            detail: {
                key
            }
        }));
    }
    return {
        completed,
        ready: raw !== null,
        toggle,
        reset
    };
}
function ApplicationPlan({ slug, closed = false }) {
    const { completed, ready, toggle, reset } = useApplicationPlan(slug);
    const { saved, notify } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSaved"])();
    const count = completed.length;
    function change(id) {
        try {
            toggle(id);
        } catch  {
            notify('Your checklist could not be saved. Allow browser storage and try again.');
        }
    }
    function clear() {
        try {
            reset();
            notify('Checklist cleared for this opportunity.');
        } catch  {
            notify('Your checklist could not be reset. Please check your browser storage settings.');
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "application-plan",
        "aria-labelledby": "application-plan-heading",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "application-plan-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$checks$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListChecks$3e$__["ListChecks"], {
                            size: 21
                        }, void 0, false, {
                            fileName: "[project]/src/components/application-plan.tsx",
                            lineNumber: 52,
                            columnNumber: 53
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/application-plan.tsx",
                        lineNumber: 52,
                        columnNumber: 47
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "YOUR PRIVATE CHECKLIST"
                            }, void 0, false, {
                                fileName: "[project]/src/components/application-plan.tsx",
                                lineNumber: 52,
                                columnNumber: 89
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                id: "application-plan-heading",
                                children: "Make a little progress."
                            }, void 0, false, {
                                fileName: "[project]/src/components/application-plan.tsx",
                                lineNumber: 52,
                                columnNumber: 126
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/application-plan.tsx",
                        lineNumber: 52,
                        columnNumber: 84
                    }, this),
                    count > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "icon-button",
                        onClick: clear,
                        "aria-label": "Reset application checklist",
                        title: "Reset checklist",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                            size: 15
                        }, void 0, false, {
                            fileName: "[project]/src/components/application-plan.tsx",
                            lineNumber: 52,
                            columnNumber: 335
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/application-plan.tsx",
                        lineNumber: 52,
                        columnNumber: 208
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/application-plan.tsx",
                lineNumber: 52,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "plan-progress-label",
                role: "status",
                "aria-live": "polite",
                children: ready ? `${count} of ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicationSteps"].length} steps checked` : 'Loading your checklist…'
            }, void 0, false, {
                fileName: "[project]/src/components/application-plan.tsx",
                lineNumber: 53,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("progress", {
                className: "plan-progress",
                value: count,
                max: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicationSteps"].length,
                "aria-label": "Application preparation progress"
            }, void 0, false, {
                fileName: "[project]/src/components/application-plan.tsx",
                lineNumber: 53,
                columnNumber: 173
            }, this),
            closed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "plan-closed-note",
                children: "This listing is closed. You can keep a personal record here, but check the provider for future rounds."
            }, void 0, false, {
                fileName: "[project]/src/components/application-plan.tsx",
                lineNumber: 54,
                columnNumber: 16
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "application-plan-steps",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicationSteps"].map((step)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: completed.includes(step.id) ? 'is-checked' : '',
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "checkbox",
                                    checked: completed.includes(step.id),
                                    disabled: !ready,
                                    onChange: ()=>change(step.id)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/application-plan.tsx",
                                    lineNumber: 55,
                                    columnNumber: 159
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: step.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/application-plan.tsx",
                                            lineNumber: 55,
                                            columnNumber: 279
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: step.description
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/application-plan.tsx",
                                            lineNumber: 55,
                                            columnNumber: 308
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/application-plan.tsx",
                                    lineNumber: 55,
                                    columnNumber: 273
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/application-plan.tsx",
                            lineNumber: 55,
                            columnNumber: 152
                        }, this)
                    }, step.id, false, {
                        fileName: "[project]/src/components/application-plan.tsx",
                        lineNumber: 55,
                        columnNumber: 74
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/application-plan.tsx",
                lineNumber: 55,
                columnNumber: 5
            }, this),
            count === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicationSteps"].length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "plan-complete",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                        size: 15
                    }, void 0, false, {
                        fileName: "[project]/src/components/application-plan.tsx",
                        lineNumber: 56,
                        columnNumber: 72
                    }, this),
                    "All steps checked. Keep a copy of what you sent."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/application-plan.tsx",
                lineNumber: 56,
                columnNumber: 43
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "plan-privacy-note",
                children: "Stored only in this browser. These are your own checkmarks, not a submission or confirmation from the provider."
            }, void 0, false, {
                fileName: "[project]/src/components/application-plan.tsx",
                lineNumber: 57,
                columnNumber: 5
            }, this),
            saved.includes(slug) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/saved",
                className: "plan-shortlist-link",
                children: [
                    "Return to your shortlist ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                        size: 14
                    }, void 0, false, {
                        fileName: "[project]/src/components/application-plan.tsx",
                        lineNumber: 58,
                        columnNumber: 106
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/application-plan.tsx",
                lineNumber: 58,
                columnNumber: 29
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "plan-save-hint",
                children: "Bookmark this listing above to find your plan easily next time."
            }, void 0, false, {
                fileName: "[project]/src/components/application-plan.tsx",
                lineNumber: 58,
                columnNumber: 142
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/application-plan.tsx",
        lineNumber: 51,
        columnNumber: 10
    }, this);
}
function ApplicationProgressBadge({ slug }) {
    const { completed, ready } = useApplicationPlan(slug);
    const submitted = completed.includes('submitted');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `application-plan-badge${submitted ? ' is-submitted' : ''}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$checks$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListChecks$3e$__["ListChecks"], {
                size: 14
            }, void 0, false, {
                fileName: "[project]/src/components/application-plan.tsx",
                lineNumber: 65,
                columnNumber: 88
            }, this),
            !ready ? 'Personal application checklist' : submitted ? 'Submitted · your own record' : completed.length ? `${completed.length} of ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$application$2d$plan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicationSteps"].length} preparation steps checked` : 'Your application checklist is ready'
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/application-plan.tsx",
        lineNumber: 65,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/components/growth-courses.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CourseCard",
    ()=>CourseCard,
    "GrowthCoursesCatalog",
    ()=>GrowthCoursesCatalog,
    "GrowthMindsetHomeSection",
    ()=>GrowthMindsetHomeSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/award.mjs [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs [app-ssr] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.mjs [app-ssr] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$courses$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/courses.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function CourseCard({ course }) {
    const isFree = course.pricing === 'Free';
    const isHighlightedProvider = course.platformGroup === 'Generation Ghana' || course.platformGroup === 'Cisco NetAcad & Cisco U.' || course.platformGroup === 'One Million Coders & Ghana Telcos';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: `course-card${isFree ? ' is-free-course' : ' is-paid-course'}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: course.url,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "course-card-media",
                "aria-label": `Open ${course.title} on ${course.provider}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: course.image,
                        alt: course.imageAlt,
                        loading: "lazy",
                        decoding: "async",
                        width: 960,
                        height: 540
                    }, void 0, false, {
                        fileName: "[project]/src/components/growth-courses.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `course-price-badge ${isFree ? 'free' : 'paid'}`,
                        children: isFree ? 'FREE COURSE' : 'PAID / PRO CERT'
                    }, void 0, false, {
                        fileName: "[project]/src/components/growth-courses.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "course-level-badge",
                        children: course.level
                    }, void 0, false, {
                        fileName: "[project]/src/components/growth-courses.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/growth-courses.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "course-card-body",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "course-provider-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `course-provider-pill${isHighlightedProvider ? ' is-cisco' : ''}`,
                                children: course.provider
                            }, void 0, false, {
                                fileName: "[project]/src/components/growth-courses.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "course-topic-label",
                                children: course.topic
                            }, void 0, false, {
                                fileName: "[project]/src/components/growth-courses.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/growth-courses.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: course.url,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: course.title
                        }, void 0, false, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/growth-courses.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "course-desc",
                        children: course.description
                    }, void 0, false, {
                        fileName: "[project]/src/components/growth-courses.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "course-meta-grid",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                        size: 13
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/growth-courses.tsx",
                                        lineNumber: 60,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    course.duration
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/growth-courses.tsx",
                                lineNumber: 60,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                        size: 13
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/growth-courses.tsx",
                                        lineNumber: 61,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    course.credential
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/growth-courses.tsx",
                                lineNumber: 61,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/growth-courses.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "course-skills-row",
                        children: course.skills.map((skill)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "course-skill-chip",
                                children: skill
                            }, skill, false, {
                                fileName: "[project]/src/components/growth-courses.tsx",
                                lineNumber: 66,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/growth-courses.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "course-card-footer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `course-cost-note ${isFree ? 'free' : 'paid'}`,
                                children: course.costLabel
                            }, void 0, false, {
                                fileName: "[project]/src/components/growth-courses.tsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: course.url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "course-enroll-link",
                                children: [
                                    "Start on platform ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        size: 15
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/growth-courses.tsx",
                                        lineNumber: 80,
                                        columnNumber: 31
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/growth-courses.tsx",
                                lineNumber: 74,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/growth-courses.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/growth-courses.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/growth-courses.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
const HOME_COURSE_TABS = [
    {
        id: 'generation-ghana',
        label: 'Generation Ghana'
    },
    {
        id: 'omcp-cisco',
        label: 'One Million Coders, MTN & Cisco'
    },
    {
        id: 'creative-marketing',
        label: 'Marketing, UI/UX & No-Code'
    },
    {
        id: 'free',
        label: 'All Free Digital Skills'
    },
    {
        id: 'paid',
        label: 'Paid & Pro Certs'
    }
];
function GrowthMindsetHomeSection() {
    const [tab, setTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('generation-ghana');
    const courses = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$courses$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSortedCourses"])();
    const freeCount = courses.filter((c)=>c.pricing === 'Free').length;
    const paidCount = courses.filter((c)=>c.pricing === 'Paid').length;
    const genGhanaCount = courses.filter((c)=>c.platformGroup === 'Generation Ghana').length;
    const omcpCiscoCount = courses.filter((c)=>c.platformGroup === 'One Million Coders & Ghana Telcos' || c.platformGroup === 'Cisco NetAcad & Cisco U.').length;
    const creativeMarketingCount = courses.filter((c)=>c.topic === 'Digital Marketing & SEO' || c.topic === 'UI/UX, Design & No-Code' || c.topic === 'IT, CRM & Business Skills').length;
    const filtered = tab === 'generation-ghana' ? courses.filter((c)=>c.platformGroup === 'Generation Ghana') : tab === 'omcp-cisco' ? courses.filter((c)=>c.platformGroup === 'One Million Coders & Ghana Telcos' || c.platformGroup === 'Cisco NetAcad & Cisco U.') : tab === 'creative-marketing' ? courses.filter((c)=>c.topic === 'Digital Marketing & SEO' || c.topic === 'UI/UX, Design & No-Code' || c.topic === 'IT, CRM & Business Skills') : tab === 'free' ? courses.filter((c)=>c.pricing === 'Free') : courses.filter((c)=>c.pricing === 'Paid');
    const visible = filtered.slice(0, 6);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "growth-courses-home section-space",
        id: "growth-mindset",
        "aria-labelledby": "growth-home-heading",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "section-heading",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "eyebrow",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                                            size: 14
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 141,
                                            columnNumber: 39
                                        }, this),
                                        " GROWTH MINDSET · ",
                                        courses.length,
                                        " DIGITAL SKILLS & BOOTCAMPS"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 141,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "growth-home-heading",
                                    children: [
                                        "Master coding, AI, cloud, data & digital marketing",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "heading-dot",
                                            children: "."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 142,
                                            columnNumber: 92
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 142,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        "Explore ",
                                        courses.length,
                                        " verified Free (",
                                        freeCount,
                                        ") and Paid (",
                                        paidCount,
                                        ") programmes—led by ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "Generation Ghana"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 144,
                                            columnNumber: 109
                                        }, this),
                                        ", ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "One Million Coders"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 144,
                                            columnNumber: 144
                                        }, this),
                                        ", ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "MTN Skills Academy"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 144,
                                            columnNumber: 181
                                        }, this),
                                        ", and ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "Cisco NetAcad"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 144,
                                            columnNumber: 222
                                        }, this),
                                        ", alongside HubSpot, Canva, Google, Oracle, Salesforce, and ALX Africa."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 143,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/growth-mindset#online-courses",
                            className: "button button-dark section-link",
                            children: [
                                "Explore all ",
                                courses.length,
                                " digital skills ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 148,
                                    columnNumber: 57
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 147,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/growth-courses.tsx",
                    lineNumber: 139,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "home-filter-row",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "home-tabs",
                            role: "group",
                            "aria-label": "Filter featured digital skills",
                            children: HOME_COURSE_TABS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: tab === item.id ? 'active' : '',
                                    "aria-pressed": tab === item.id,
                                    onClick: ()=>setTab(item.id),
                                    children: [
                                        item.label,
                                        item.id === 'generation-ghana' ? ` (${genGhanaCount})` : item.id === 'omcp-cisco' ? ` (${omcpCiscoCount})` : item.id === 'creative-marketing' ? ` (${creativeMarketingCount})` : item.id === 'free' ? ` (${freeCount})` : ` (${paidCount})`
                                    ]
                                }, item.id, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 155,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 153,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/growth-mindset#growth-articles",
                            className: "text-link",
                            children: [
                                "Leadership fellowships & essay guides ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    size: 14
                                }, void 0, false, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 176,
                                    columnNumber: 51
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 175,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/growth-courses.tsx",
                    lineNumber: 152,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "card-grid",
                    children: visible.map((course)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CourseCard, {
                            course: course
                        }, course.id, false, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 182,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/growth-courses.tsx",
                    lineNumber: 180,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "growth-home-banner",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "growth-home-banner-copy",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "eyebrow",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                            size: 13
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 188,
                                            columnNumber: 39
                                        }, this),
                                        " 7 IN-DEMAND DIGITAL SKILL TRACKS"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 188,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: "Code, design, market, automate, or defend—start at $0 today."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 189,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        "Filter across ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "AI & Data"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 191,
                                            columnNumber: 29
                                        }, this),
                                        ", ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "Cybersecurity"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 191,
                                            columnNumber: 57
                                        }, this),
                                        ", ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "Networking & Cloud"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 191,
                                            columnNumber: 89
                                        }, this),
                                        ", ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "Programming & Web"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 191,
                                            columnNumber: 126
                                        }, this),
                                        ", ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "Digital Marketing & SEO"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 191,
                                            columnNumber: 162
                                        }, this),
                                        ", ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "UI/UX & No-Code"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 191,
                                            columnNumber: 204
                                        }, this),
                                        ", and ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "IT, CRM & Business Skills"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 191,
                                            columnNumber: 242
                                        }, this),
                                        "."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 190,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 187,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "growth-home-banner-actions",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/events?view=courses",
                                    className: "button button-red",
                                    children: [
                                        "Open Events & Courses (",
                                        courses.length,
                                        " Courses) ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 196,
                                            columnNumber: 64
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 195,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/growth-mindset#growth-articles",
                                    className: "button button-outline",
                                    children: "Read career & essay guides"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 198,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 194,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/growth-courses.tsx",
                    lineNumber: 186,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/growth-courses.tsx",
            lineNumber: 138,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/growth-courses.tsx",
        lineNumber: 137,
        columnNumber: 5
    }, this);
}
const PRICING_TABS = [
    'All Courses',
    'Free Courses',
    'Paid & Pro Certs'
];
const PLATFORM_FILTERS = [
    'All Platforms',
    'Generation Ghana',
    'One Million Coders & Ghana Telcos',
    'Cisco NetAcad & Cisco U.',
    'Marketing, Design & No-Code',
    'Google, Skillshop & Coursera',
    'IBM, AWS, Microsoft & Oracle',
    'Harvard, GitHub, Kaggle & freeCodeCamp',
    'Salesforce Trailhead',
    'ALX Africa'
];
const TOPIC_FILTERS = [
    'All Topics',
    'AI & Data Science',
    'Cybersecurity',
    'Networking & Cloud',
    'Programming & Web',
    'Digital Marketing & SEO',
    'UI/UX, Design & No-Code',
    'IT, CRM & Business Skills'
];
function GrowthCoursesCatalog({ embeddedInEventsHub = false }) {
    const [pricingTab, setPricingTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('All Courses');
    const [platform, setPlatform] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('All Platforms');
    const [topic, setTopic] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('All Topics');
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const allCourses = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$courses$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSortedCourses"])();
    const freeCount = allCourses.filter((c)=>c.pricing === 'Free').length;
    const paidCount = allCourses.filter((c)=>c.pricing === 'Paid').length;
    const matching = allCourses.filter((course)=>{
        const priceOk = pricingTab === 'All Courses' ? true : pricingTab === 'Free Courses' ? course.pricing === 'Free' : course.pricing === 'Paid';
        const platformOk = platform === 'All Platforms' || course.platformGroup === platform;
        const topicOk = topic === 'All Topics' || course.topic === topic;
        const q = query.trim().toLowerCase();
        const textOk = !q || `${course.title} ${course.provider} ${course.platformGroup} ${course.topic} ${course.duration} ${course.level} ${course.costLabel} ${course.credential} ${course.description} ${course.skills.join(' ')}`.toLowerCase().includes(q);
        return priceOk && platformOk && topicOk && textOk;
    });
    function resetAll() {
        setPricingTab('All Courses');
        setPlatform('All Platforms');
        setTopic('All Topics');
        setQuery('');
    }
    const hasActiveFilter = pricingTab !== 'All Courses' || platform !== 'All Platforms' || topic !== 'All Topics' || Boolean(query.trim());
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `growth-catalog-section${embeddedInEventsHub ? ' embedded-courses-catalog' : ' section-space'}`,
        id: "online-courses",
        "aria-labelledby": "online-courses-heading",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: embeddedInEventsHub ? undefined : 'container',
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "section-heading",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "eyebrow",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                            size: 14
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 279,
                                            columnNumber: 39
                                        }, this),
                                        " ",
                                        allCourses.length,
                                        " VERIFIED DIGITAL SKILLS · 7 SKILL TRACKS"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 279,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "online-courses-heading",
                                    children: [
                                        "Digital Skills, Generation Ghana & Certifications",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "heading-dot",
                                            children: "."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 280,
                                            columnNumber: 94
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 280,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        allCourses.length,
                                        " verified Free (",
                                        freeCount,
                                        ") and Paid (",
                                        paidCount,
                                        ") digital skills programmes—led by ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "Generation Ghana"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 282,
                                            columnNumber: 119
                                        }, this),
                                        ", ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "One Million Coders"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 282,
                                            columnNumber: 154
                                        }, this),
                                        ", ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "MTN Skills Academy"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 282,
                                            columnNumber: 191
                                        }, this),
                                        ", and ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "Cisco NetAcad"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 282,
                                            columnNumber: 232
                                        }, this),
                                        ", plus HubSpot, Canva, Google, Oracle, Salesforce, GitHub, Kaggle, and ALX Africa."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 281,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 278,
                            columnNumber: 11
                        }, this),
                        !embeddedInEventsHub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#growth-articles",
                            className: "button button-outline section-link",
                            children: [
                                "Jump to fellowships & guides ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    size: 15
                                }, void 0, false, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 287,
                                    columnNumber: 44
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 286,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/growth-courses.tsx",
                    lineNumber: 277,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "courses-filter-panel",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "category-filter-pills",
                            role: "group",
                            "aria-label": "Filter courses by price",
                            children: PRICING_TABS.map((label)=>{
                                const count = label === 'All Courses' ? allCourses.length : label === 'Free Courses' ? freeCount : paidCount;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: pricingTab === label ? 'active' : '',
                                    "aria-pressed": pricingTab === label,
                                    onClick: ()=>setPricingTab(label),
                                    children: [
                                        label,
                                        " (",
                                        count,
                                        ")"
                                    ]
                                }, label, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 298,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 293,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "category-filter-pills skill-track-pills",
                            role: "group",
                            "aria-label": "Quick filter by digital skill track",
                            children: TOPIC_FILTERS.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: topic === t ? 'active' : '',
                                    "aria-pressed": topic === t,
                                    onClick: ()=>setTopic(t),
                                    children: t
                                }, t, false, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 313,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 311,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "courses-controls-grid",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "courses-search-box",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 327,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "search",
                                            value: query,
                                            onChange: (e)=>setQuery(e.target.value),
                                            placeholder: "Search Generation Ghana, One Million Coders, Cisco, AWS, Data Analyst, Figma…",
                                            "aria-label": "Search verified online courses"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 328,
                                            columnNumber: 15
                                        }, this),
                                        query && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setQuery(''),
                                            "aria-label": "Clear course search",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 15
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/growth-courses.tsx",
                                                lineNumber: 337,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 336,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 326,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "courses-select-box",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            htmlFor: "course-platform-select",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                                    size: 12
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/growth-courses.tsx",
                                                    lineNumber: 343,
                                                    columnNumber: 55
                                                }, this),
                                                " Platform / Academy"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 343,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            id: "course-platform-select",
                                            value: platform,
                                            onChange: (e)=>setPlatform(e.target.value),
                                            children: PLATFORM_FILTERS.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: p,
                                                    children: p
                                                }, p, false, {
                                                    fileName: "[project]/src/components/growth-courses.tsx",
                                                    lineNumber: 350,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 344,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 342,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "courses-select-box",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            htmlFor: "course-topic-select",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                    size: 12
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/growth-courses.tsx",
                                                    lineNumber: 356,
                                                    columnNumber: 52
                                                }, this),
                                                " Digital Skill Track"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 356,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            id: "course-topic-select",
                                            value: topic,
                                            onChange: (e)=>setTopic(e.target.value),
                                            children: TOPIC_FILTERS.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: t,
                                                    children: t
                                                }, t, false, {
                                                    fileName: "[project]/src/components/growth-courses.tsx",
                                                    lineNumber: 363,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 357,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 355,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 325,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/growth-courses.tsx",
                    lineNumber: 292,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "browse-toolbar events-count-bar",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "Showing ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: matching.length
                                }, void 0, false, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 372,
                                    columnNumber: 21
                                }, this),
                                " verified digital skills ",
                                matching.length === 1 ? 'programme' : 'programmes',
                                hasActiveFilter && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "reset-filters",
                                    onClick: resetAll,
                                    children: [
                                        "Reset filters ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            size: 12
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/growth-courses.tsx",
                                            lineNumber: 375,
                                            columnNumber: 31
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 374,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 371,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                    size: 14
                                }, void 0, false, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 379,
                                    columnNumber: 17
                                }, this),
                                " Official provider links · Free digital skills listed first"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 379,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/growth-courses.tsx",
                    lineNumber: 370,
                    columnNumber: 9
                }, this),
                matching.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "card-grid",
                    children: matching.map((course)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CourseCard, {
                            course: course
                        }, course.id, false, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 385,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/growth-courses.tsx",
                    lineNumber: 383,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "empty-state browser-empty",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "empty-icon",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                size: 28
                            }, void 0, false, {
                                fileName: "[project]/src/components/growth-courses.tsx",
                                lineNumber: 390,
                                columnNumber: 42
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 390,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "No courses match that filter"
                        }, void 0, false, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 391,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Try searching for “Canva”, “SEO”, “Figma”, “Cisco”, “MTN”, “Python”, or reset your filters."
                        }, void 0, false, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 392,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "button button-red",
                            onClick: resetAll,
                            children: [
                                "Show all ",
                                allCourses.length,
                                " courses ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/src/components/growth-courses.tsx",
                                    lineNumber: 394,
                                    columnNumber: 52
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/growth-courses.tsx",
                            lineNumber: 393,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/growth-courses.tsx",
                    lineNumber: 389,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/growth-courses.tsx",
            lineNumber: 276,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/growth-courses.tsx",
        lineNumber: 271,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/newsletter.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Newsletter",
    ()=>Newsletter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.mjs [app-ssr] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.mjs [app-ssr] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-circle.mjs [app-ssr] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/contact.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
function Newsletter({ standalone = false }) {
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [draft, setDraft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const { notify } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSaved"])();
    function prepareRequest(event) {
        event.preventDefault();
        const nextEmail = email.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
            setError('Please enter a valid email address.');
            return;
        }
        setError('');
        setDraft({
            subject: 'Newsletter signup request',
            body: `Hello Future Finder,\n\nI’d like to receive your opportunity updates. Please let me know how to join the newsletter.\n\nMy email address: ${nextEmail}\n\nThank you!`
        });
    }
    async function copyRequest() {
        if (!draft) return;
        try {
            await navigator.clipboard.writeText((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["emailDraftText"])(draft));
            setError('');
            notify('Request copied. Paste it into your email app to send it.');
        } catch  {
            setError(`Clipboard access is unavailable. Email ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["contactEmail"]} to request newsletter updates.`);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "newsletter",
        className: `newsletter-section${standalone ? ' standalone-newsletter' : ''}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "newsletter-band",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "newsletter-copy",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "eyebrow",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/newsletter.tsx",
                                        lineNumber: 37,
                                        columnNumber: 66
                                    }, this),
                                    " A LITTLE INSPIRATION. A LOT OF POSSIBILITY."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/newsletter.tsx",
                                lineNumber: 37,
                                columnNumber: 40
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: [
                                    "Your next opportunity.",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/components/newsletter.tsx",
                                        lineNumber: 37,
                                        columnNumber: 161
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Straight to your inbox."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/newsletter.tsx",
                                        lineNumber: 37,
                                        columnNumber: 167
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/newsletter.tsx",
                                lineNumber: 37,
                                columnNumber: 135
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "The opportunities you need. The encouragement to go for them."
                            }, void 0, false, {
                                fileName: "[project]/src/components/newsletter.tsx",
                                lineNumber: 37,
                                columnNumber: 208
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/newsletter.tsx",
                        lineNumber: 37,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "newsletter-form-wrap",
                        children: [
                            draft ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "newsletter-success",
                                role: "status",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                            size: 25
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/newsletter.tsx",
                                            lineNumber: 39,
                                            columnNumber: 74
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/newsletter.tsx",
                                        lineNumber: 39,
                                        columnNumber: 68
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: "Finish in your email app."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 39,
                                                columnNumber: 104
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: "Your request is ready, not sent. Send it to our team to ask about email updates. Preparing a request does not subscribe you."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 39,
                                                columnNumber: 138
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "newsletter-email-actions",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createMailto"])(draft),
                                                        className: "button button-red",
                                                        children: [
                                                            "Open email app ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/newsletter.tsx",
                                                                lineNumber: 39,
                                                                columnNumber: 386
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/newsletter.tsx",
                                                        lineNumber: 39,
                                                        columnNumber: 311
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: copyRequest,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                                size: 13
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/newsletter.tsx",
                                                                lineNumber: 39,
                                                                columnNumber: 458
                                                            }, this),
                                                            "Copy request"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/newsletter.tsx",
                                                        lineNumber: 39,
                                                        columnNumber: 414
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 39,
                                                columnNumber: 269
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>{
                                                    setDraft(null);
                                                    setError('');
                                                },
                                                children: [
                                                    "Change email ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        size: 13
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/newsletter.tsx",
                                                        lineNumber: 39,
                                                        columnNumber: 588
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 39,
                                                columnNumber: 503
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/newsletter.tsx",
                                        lineNumber: 39,
                                        columnNumber: 99
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/newsletter.tsx",
                                lineNumber: 39,
                                columnNumber: 18
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: prepareRequest,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "newsletter-email",
                                        className: "newsletter-label",
                                        children: "Ask the team about free email updates."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/newsletter.tsx",
                                        lineNumber: 40,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "newsletter-input",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 41,
                                                columnNumber: 45
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: "newsletter-email",
                                                "aria-label": "Your email address",
                                                type: "email",
                                                value: email,
                                                maxLength: 254,
                                                onChange: (event)=>{
                                                    setEmail(event.target.value);
                                                    setError('');
                                                },
                                                placeholder: "Your email address",
                                                autoComplete: "email",
                                                required: true
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 41,
                                                columnNumber: 63
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "button button-red",
                                                type: "submit",
                                                children: [
                                                    "Request updates ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/newsletter.tsx",
                                                        lineNumber: 41,
                                                        columnNumber: 368
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 41,
                                                columnNumber: 300
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/newsletter.tsx",
                                        lineNumber: 41,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "newsletter-fineprint",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        size: 13
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/newsletter.tsx",
                                                        lineNumber: 42,
                                                        columnNumber: 55
                                                    }, this),
                                                    " Always free"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 42,
                                                columnNumber: 49
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        size: 13
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/newsletter.tsx",
                                                        lineNumber: 42,
                                                        columnNumber: 99
                                                    }, this),
                                                    " Via your email app"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 42,
                                                columnNumber: 93
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/privacy",
                                                children: "Privacy policy"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 42,
                                                columnNumber: 144
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/newsletter.tsx",
                                        lineNumber: 42,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/newsletter.tsx",
                                lineNumber: 39,
                                columnNumber: 636
                            }, this),
                            !draft && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "newsletter-delivery-note",
                                        children: "Prepares an email for you to review and send. This is not an automatic subscription."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/newsletter.tsx",
                                        lineNumber: 44,
                                        columnNumber: 22
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        className: "newsletter-community-cta",
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["communityChannelUrl"],
                                        target: "_blank",
                                        rel: "noreferrer",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                size: 16
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 44,
                                                columnNumber: 250
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Follow the community on WhatsApp"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 44,
                                                columnNumber: 277
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/newsletter.tsx",
                                                lineNumber: 44,
                                                columnNumber: 322
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/newsletter.tsx",
                                        lineNumber: 44,
                                        columnNumber: 150
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/newsletter.tsx",
                                lineNumber: 44,
                                columnNumber: 20
                            }, this),
                            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "form-error",
                                role: "alert",
                                children: error
                            }, void 0, false, {
                                fileName: "[project]/src/components/newsletter.tsx",
                                lineNumber: 45,
                                columnNumber: 19
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/newsletter.tsx",
                        lineNumber: 38,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "newsletter-decoration",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                fileName: "[project]/src/components/newsletter.tsx",
                                lineNumber: 47,
                                columnNumber: 65
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                fileName: "[project]/src/components/newsletter.tsx",
                                lineNumber: 47,
                                columnNumber: 73
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                fileName: "[project]/src/components/newsletter.tsx",
                                lineNumber: 47,
                                columnNumber: 81
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/newsletter.tsx",
                        lineNumber: 47,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/newsletter.tsx",
                lineNumber: 36,
                columnNumber: 32
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 36,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/newsletter.tsx",
        lineNumber: 35,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/components/opportunity-browser.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HomeJobs",
    ()=>HomeJobs,
    "OpportunityBrowser",
    ()=>OpportunityBrowser,
    "SavedBrowser",
    ()=>SavedBrowser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bookmark.mjs [app-ssr] (ecmascript) <export default as Bookmark>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs [app-ssr] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LoaderCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs [app-ssr] (ecmascript) <export default as LoaderCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/categories.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$opportunity$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/opportunity-card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
function HomeJobs({ items }) {
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('All opportunities');
    const tabs = [
        'All opportunities',
        'Internships',
        'Remote'
    ];
    const filtered = items.filter((item)=>!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isClosed"])(item) && (filter === 'All opportunities' || (filter === 'Internships' ? /internship|graduate programme/i.test(item.kind) : /remote|online/i.test(item.location)))).slice(0, 3);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "home-filter-row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "home-tabs",
                        "aria-label": "Filter latest jobs",
                        children: tabs.map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setFilter(tab),
                                "aria-pressed": filter === tab,
                                className: tab === filter ? 'active' : '',
                                children: tab
                            }, tab, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 15,
                                columnNumber: 121
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 15,
                        columnNumber: 45
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "fresh-note",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 15,
                                columnNumber: 294
                            }, this),
                            " Curated with care. Always free to explore."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 15,
                        columnNumber: 265
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 15,
                columnNumber: 12
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card-grid",
                children: filtered.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$opportunity$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["OpportunityCard"], {
                        opportunity: item
                    }, item.slug, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 15,
                        columnNumber: 407
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 15,
                columnNumber: 358
            }, this),
            !filtered.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "empty-state",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                        size: 28
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 15,
                        columnNumber: 519
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "More opportunities are on the way"
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 15,
                        columnNumber: 539
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Explore all jobs to find your next step."
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 15,
                        columnNumber: 581
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "text-link",
                        href: "/jobs",
                        children: [
                            "Browse jobs ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                size: 15
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 15,
                                columnNumber: 681
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 15,
                        columnNumber: 628
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 15,
                columnNumber: 490
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/opportunity-browser.tsx",
        lineNumber: 15,
        columnNumber: 10
    }, this);
}
function OpportunityBrowser({ items, initialQuery = '', initialCategory = '', initialClosingSoon = false }) {
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialQuery);
    const [category, setCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialCategory);
    const [location, setLocation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const defaultStatus = initialQuery || !items.some((item)=>!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isClosed"])(item)) ? 'all' : 'open';
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialClosingSoon ? 'open' : defaultStatus);
    const [closingSoon, setClosingSoon] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialClosingSoon);
    const [sort, setSort] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialClosingSoon ? 'deadline' : 'newest');
    const [limit, setLimit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(9);
    const matching = items.filter((item)=>{
        const textMatch = `${item.title} ${item.organization} ${item.location} ${item.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase().trim());
        const locationMatch = !location || (location === 'remote' ? /remote|online/i.test(item.location) : location === 'europe' ? /france|germany|uk|united kingdom|netherlands|belgium|italy|spain|europe|cambridge|oxford|lithuania|sweden|finland|poland|hungary/i.test(item.location) : location === 'africa' ? /africa|ghana|kenya|accra|nigeria|ethiopia|abuja|nairobi/i.test(item.location) : item.location.toLowerCase().includes(location));
        return textMatch && locationMatch && (!category || item.category === category) && (!closingSoon || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isClosingSoon"])(item)) && (status === 'all' || (status === 'open' ? !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isClosed"])(item) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isClosed"])(item)));
    }).sort((a, b)=>sort === 'title' ? a.displayTitle.localeCompare(b.displayTitle) : sort === 'deadline' ? (/^\d{4}-/.test(a.deadline) ? a.deadline : '9999').localeCompare(/^\d{4}-/.test(b.deadline) ? b.deadline : '9999') : b.date.localeCompare(a.date));
    function reset() {
        setQuery('');
        setCategory(initialCategory);
        setLocation('');
        setStatus(defaultStatus);
        setClosingSoon(false);
        setSort('newest');
        setLimit(9);
    }
    function toggleClosingSoon() {
        setClosingSoon((current)=>!current);
        if (!closingSoon) {
            setSort('deadline');
            setStatus('open');
        }
        setLimit(9);
    }
    const hasFilters = Boolean(query || location || closingSoon || status !== defaultStatus || category !== initialCategory);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "browser",
        children: [
            !items.some((item)=>!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isClosed"])(item)) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "archived-notice",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"], {
                        size: 19
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 37,
                        columnNumber: 79
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "No open deadlines right now. Explore these past programmes while you plan your next step, and check the provider’s website for future application rounds."
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 37,
                        columnNumber: 105
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 37,
                columnNumber: 46
            }, this),
            !initialCategory && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "category-filter-pills",
                "aria-label": "Filter by category",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: !category ? 'active' : '',
                        onClick: ()=>{
                            setCategory('');
                            setLimit(9);
                        },
                        children: "All opportunities"
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 38,
                        columnNumber: 97
                    }, this),
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                setCategory(item.slug);
                                setLimit(9);
                            },
                            className: category === item.slug ? 'active' : '',
                            children: item.label
                        }, item.slug, false, {
                            fileName: "[project]/src/components/opportunity-browser.tsx",
                            lineNumber: 38,
                            columnNumber: 243
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 38,
                columnNumber: 26
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "browse-tools",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "browse-search",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 39,
                                columnNumber: 66
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: query,
                                onChange: (event)=>{
                                    setQuery(event.target.value);
                                    setLimit(9);
                                },
                                placeholder: "Search by title, keyword, or organisation",
                                "aria-label": "Search opportunities"
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 39,
                                columnNumber: 86
                            }, this),
                            query && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "icon-button",
                                onClick: ()=>setQuery(''),
                                "aria-label": "Clear search",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 15
                                }, void 0, false, {
                                    fileName: "[project]/src/components/opportunity-browser.tsx",
                                    lineNumber: 39,
                                    columnNumber: 363
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 39,
                                columnNumber: 276
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 39,
                        columnNumber: 35
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "browse-select",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "location-filter",
                                children: "Location"
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 39,
                                columnNumber: 425
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                id: "location-filter",
                                value: location,
                                onChange: (event)=>{
                                    setLocation(event.target.value);
                                    setLimit(9);
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: "Anywhere in the world"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 39,
                                        columnNumber: 590
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "ghana",
                                        children: "Ghana"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 39,
                                        columnNumber: 637
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "africa",
                                        children: "Across Africa"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 39,
                                        columnNumber: 673
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "europe",
                                        children: "Europe"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 39,
                                        columnNumber: 718
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "remote",
                                        children: "Remote / Online"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 39,
                                        columnNumber: 756
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "united states",
                                        children: "United States"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 39,
                                        columnNumber: 803
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 39,
                                columnNumber: 474
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 39,
                        columnNumber: 394
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "browse-select",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "status-filter",
                                children: "Application status"
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 39,
                                columnNumber: 901
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                id: "status-filter",
                                value: status,
                                onChange: (event)=>{
                                    setStatus(event.target.value);
                                    if (event.target.value === 'closed') setClosingSoon(false);
                                    setLimit(9);
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "open",
                                        children: "Upcoming / no fixed date"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 39,
                                        columnNumber: 1128
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "all",
                                        children: "All opportunities"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 39,
                                        columnNumber: 1182
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "closed",
                                        children: "Applications closed"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 39,
                                        columnNumber: 1228
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 39,
                                columnNumber: 958
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 39,
                        columnNumber: 870
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 39,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "browse-deadline-tools",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: `closing-soon-toggle${closingSoon ? ' active' : ''}`,
                        "aria-pressed": closingSoon,
                        onClick: toggleClosingSoon,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"], {
                                size: 14
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 40,
                                columnNumber: 186
                            }, this),
                            "Closing within 14 days",
                            closingSoon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                size: 12
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 40,
                                columnNumber: 250
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 40,
                        columnNumber: 44
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Dates come from published listings, not live availability checks."
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 40,
                        columnNumber: 275
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 40,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "browse-toolbar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: matching.length
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 41,
                                columnNumber: 40
                            }, this),
                            " ",
                            matching.length === 1 ? 'opportunity' : 'opportunities',
                            " ",
                            closingSoon ? 'with a listed deadline within 14 days' : 'for your next chapter',
                            hasFilters && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "reset-filters",
                                onClick: reset,
                                children: [
                                    "Clear filters ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 12
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 41,
                                        columnNumber: 293
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 41,
                                columnNumber: 229
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 41,
                        columnNumber: 37
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Sort by: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: sort,
                                onChange: (event)=>setSort(event.target.value),
                                "aria-label": "Sort opportunities",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "newest",
                                        children: "Most recent"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 41,
                                        columnNumber: 439
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "deadline",
                                        children: "Deadline"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 41,
                                        columnNumber: 482
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "title",
                                        children: "Title A–Z"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 41,
                                        columnNumber: 524
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 41,
                                columnNumber: 338
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 41,
                        columnNumber: 322
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 41,
                columnNumber: 5
            }, this),
            matching.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card-grid",
                        children: matching.slice(0, limit).map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$opportunity$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["OpportunityCard"], {
                                opportunity: item,
                                photo: item.category === 'scholarships'
                            }, item.slug, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 42,
                                columnNumber: 91
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 42,
                        columnNumber: 26
                    }, this),
                    limit < matching.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "load-more",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "button button-outline",
                                onClick: ()=>setLimit((current)=>current + 9),
                                children: [
                                    "Discover more opportunities ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                        size: 17
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-browser.tsx",
                                        lineNumber: 42,
                                        columnNumber: 368
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 42,
                                columnNumber: 249
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "Showing ",
                                    Math.min(limit, matching.length),
                                    " of ",
                                    matching.length,
                                    " opportunities"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 42,
                                columnNumber: 402
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 42,
                        columnNumber: 222
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 42,
                columnNumber: 24
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "empty-state browser-empty",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "empty-icon",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                            size: 30
                        }, void 0, false, {
                            fileName: "[project]/src/components/opportunity-browser.tsx",
                            lineNumber: 42,
                            columnNumber: 571
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 42,
                        columnNumber: 542
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "A different path might be waiting."
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 42,
                        columnNumber: 598
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "We couldn’t find an exact match. Try a broader search or clear your filters."
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 42,
                        columnNumber: 641
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "button button-red",
                        onClick: reset,
                        children: [
                            "Clear filters ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 42,
                                columnNumber: 792
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 42,
                        columnNumber: 724
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 42,
                columnNumber: 499
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/opportunity-browser.tsx",
        lineNumber: 36,
        columnNumber: 10
    }, this);
}
function SavedBrowser({ items }) {
    const { saved, loading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSaved"])();
    const filtered = items.filter((item)=>saved.includes(item.slug));
    if (loading) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "empty-state browser-empty",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LoaderCircle$3e$__["LoaderCircle"], {
                className: "spin",
                size: 28
            }, void 0, false, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 49,
                columnNumber: 66
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Loading your saved opportunities…"
            }, void 0, false, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 49,
                columnNumber: 109
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/opportunity-browser.tsx",
        lineNumber: 49,
        columnNumber: 23
    }, this);
    return filtered.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "browse-toolbar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: filtered.length
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 50,
                                columnNumber: 65
                            }, this),
                            " ",
                            filtered.length === 1 ? 'opportunity' : 'opportunities',
                            " on your shortlist"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 50,
                        columnNumber: 62
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "text-link",
                        href: "/opportunities",
                        children: [
                            "Find something else ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                size: 15
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-browser.tsx",
                                lineNumber: 50,
                                columnNumber: 249
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 50,
                        columnNumber: 179
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 50,
                columnNumber: 30
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "saved-planner-note",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"], {
                        size: 15
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 50,
                        columnNumber: 320
                    }, this),
                    "Open a listing to use its private checklist or download a reminder for a fixed deadline. Your progress stays in this browser."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 50,
                columnNumber: 286
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card-grid",
                children: filtered.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$opportunity$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["OpportunityCard"], {
                        opportunity: item,
                        showPlan: true
                    }, item.slug, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 50,
                        columnNumber: 524
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 50,
                columnNumber: 475
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/opportunity-browser.tsx",
        lineNumber: 50,
        columnNumber: 28
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "empty-state browser-empty",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "empty-icon",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__["Bookmark"], {
                    size: 32
                }, void 0, false, {
                    fileName: "[project]/src/components/opportunity-browser.tsx",
                    lineNumber: 50,
                    columnNumber: 673
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 50,
                columnNumber: 644
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Your future shortlist starts here."
            }, void 0, false, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 50,
                columnNumber: 702
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    "Tap the bookmark on any opportunity to keep it here.",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 50,
                        columnNumber: 800
                    }, this),
                    "Pick up where you left off, whenever you’re ready."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 50,
                columnNumber: 745
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/opportunities",
                className: "button button-red",
                children: [
                    "Explore opportunities ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                        size: 17
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-browser.tsx",
                        lineNumber: 50,
                        columnNumber: 940
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 50,
                columnNumber: 860
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                children: "Your saved opportunities and checklists are private to this browser."
            }, void 0, false, {
                fileName: "[project]/src/components/opportunity-browser.tsx",
                lineNumber: 50,
                columnNumber: 971
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/opportunity-browser.tsx",
        lineNumber: 50,
        columnNumber: 601
    }, this);
}
}),
"[project]/src/components/opportunity-card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CompactCard",
    ()=>CompactCard,
    "OpportunityCard",
    ()=>OpportunityCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs [app-ssr] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/categories.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$application$2d$plan$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/application-plan.tsx [app-ssr] (ecmascript)");
;
;
;
;
;
;
function OpportunityCard({ opportunity, showPlan = false }) {
    const item = opportunity;
    const category = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getCategory"])(item.category);
    const status = item.isMatchPreview ? {
        state: 'upcoming',
        label: 'Match & Scholarships Guide'
    } : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicationStatus"])(item);
    const closed = status.state === 'closed';
    const href = `/${item.category}/${item.slug}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: `opportunity-card photo-card${closed ? ' closed-card' : ''}${item.isMatchPreview ? ' match-card' : ''}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card-photo",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: href,
                        tabIndex: -1,
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: item.image,
                            alt: item.imageAlt,
                            loading: "lazy",
                            decoding: "async",
                            width: 640,
                            height: 360
                        }, void 0, false, {
                            fileName: "[project]/src/components/opportunity-card.tsx",
                            lineNumber: 28,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `photo-tag ${category?.color || 'blue'}`,
                        children: item.kind
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SaveButton"], {
                        slug: item.slug
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-card.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card-content",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "photo-card-organization",
                        children: item.organization
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: href,
                            children: item.displayTitle
                        }, void 0, false, {
                            fileName: "[project]/src/components/opportunity-card.tsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "card-excerpt",
                        children: item.excerpt
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card-meta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                title: item.location,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                        size: 14,
                                        strokeWidth: 1.8
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-card.tsx",
                                        lineNumber: 52,
                                        columnNumber: 13
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shortLocation"])(item.location)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/opportunity-card.tsx",
                                lineNumber: 51,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"], {
                                        size: 14,
                                        strokeWidth: 1.8
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-card.tsx",
                                        lineNumber: 56,
                                        columnNumber: 13
                                    }, this),
                                    item.isMatchPreview ? `Match date: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDeadline"])(item.date)}` : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDeadline"])(item.deadline)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/opportunity-card.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    showPlan && item.applyUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$application$2d$plan$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ApplicationProgressBadge"], {
                        slug: item.slug
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 61,
                        columnNumber: 39
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card-bottom",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `application-status ${status.state}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-card.tsx",
                                        lineNumber: 65,
                                        columnNumber: 13
                                    }, this),
                                    status.label
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/opportunity-card.tsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: href,
                                "aria-label": `View ${item.displayTitle}`,
                                children: [
                                    item.isMatchPreview ? 'Read guide' : 'View details',
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/opportunity-card.tsx",
                                        lineNumber: 70,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/opportunity-card.tsx",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-card.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/opportunity-card.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
function CompactCard({ opportunity }) {
    const status = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicationStatus"])(opportunity);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        className: "compact-card",
        href: `/${opportunity.category}/${opportunity.slug}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "compact-thumb",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: opportunity.image,
                    alt: opportunity.imageAlt,
                    loading: "lazy",
                    decoding: "async",
                    width: 160,
                    height: 100
                }, void 0, false, {
                    fileName: "[project]/src/components/opportunity-card.tsx",
                    lineNumber: 83,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/opportunity-card.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "compact-content",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "compact-organization",
                        children: opportunity.organization
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: opportunity.displayTitle
                    }, void 0, false, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "compact-meta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                size: 12
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-card.tsx",
                                lineNumber: 89,
                                columnNumber: 11
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shortLocation"])(opportunity.location),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "·"
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-card.tsx",
                                lineNumber: 91,
                                columnNumber: 11
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDeadline"])(opportunity.deadline),
                            status.state === 'closed' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "compact-closed",
                                children: "Closed"
                            }, void 0, false, {
                                fileName: "[project]/src/components/opportunity-card.tsx",
                                lineNumber: 93,
                                columnNumber: 41
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/opportunity-card.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/opportunity-card.tsx",
                lineNumber: 85,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                size: 20,
                className: "compact-arrow"
            }, void 0, false, {
                fileName: "[project]/src/components/opportunity-card.tsx",
                lineNumber: 96,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/opportunity-card.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/public-form.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PublicForm",
    ()=>PublicForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.mjs [app-ssr] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.mjs [app-ssr] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.mjs [app-ssr] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/categories.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/contact.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
function PublicForm({ kind, initialSubject = '' }) {
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [draft, setDraft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const fields = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        subject: initialSubject
    });
    const draftHeading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const { notify } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSaved"])();
    const isSubmission = kind === 'submit';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (draft) draftHeading.current?.focus();
    }, [
        draft
    ]);
    function prepareEmail(event) {
        event.preventDefault();
        if (!event.currentTarget.reportValidity()) return;
        setError('');
        const values = {};
        new FormData(event.currentTarget).forEach((value, key)=>{
            if (typeof value === 'string') values[key] = value.trim();
        });
        fields.current = values;
        if ((values.name || '').length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email || '')) {
            setError('Please enter your name and a valid reply email address.');
            return;
        }
        if (isSubmission) {
            let validUrl = false;
            try {
                validUrl = [
                    'http:',
                    'https:'
                ].includes(new URL(values.url).protocol);
            } catch  {}
            const category = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getCategory"])(values.category);
            if ((values.title || '').length < 5 || !category || !validUrl || (values.description || '').length < 20) {
                setError('Include a title, category, http(s) application link, and at least 20 characters of opportunity details.');
                return;
            }
            setDraft({
                subject: `Opportunity submission: ${values.title}`,
                body: `Hello Future Finder,\n\nI would like to share this opportunity for review.\n\nTitle: ${values.title}\nCategory: ${category.label}\nOfficial application link: ${values.url}\n\nOpportunity details:\n${values.description}\n\nSubmitted by: ${values.name}\nReply email: ${values.email}\n\nThank you!`
            });
        } else {
            if ((values.subject || '').length < 3 || (values.message || '').length < 10) {
                setError('Please add a subject and a message of at least 10 characters.');
                return;
            }
            setDraft({
                subject: values.subject,
                body: `Hello Future Finder,\n\n${values.message}\n\nName: ${values.name}\nReply email: ${values.email}`
            });
        }
    }
    async function copyEmail() {
        if (!draft) return;
        try {
            await navigator.clipboard.writeText((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["emailDraftText"])(draft));
            notify('Email draft copied. Paste it into your email app and send when ready.');
            setError('');
        } catch  {
            setError('Clipboard access is unavailable. Select and copy the prepared email below.');
        }
    }
    if (draft) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "form-success email-draft-ready",
        "aria-labelledby": "email-draft-heading",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "form-success-icon",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                    size: 27
                }, void 0, false, {
                    fileName: "[project]/src/components/public-form.tsx",
                    lineNumber: 62,
                    columnNumber: 41
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 62,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "email-draft-heading",
                ref: draftHeading,
                tabIndex: -1,
                children: "Your email draft is ready."
            }, void 0, false, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 63,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    "Nothing has been sent or stored by this website. Open your email app, review the details, and send your ",
                    isSubmission ? 'opportunity for review' : 'message',
                    " to our team."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 64,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "email-draft-meta",
                children: [
                    "To: ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "email-draft-recipient",
                        href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["contactEmail"]}`,
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["contactEmail"]
                    }, void 0, false, {
                        fileName: "[project]/src/components/public-form.tsx",
                        lineNumber: 65,
                        columnNumber: 41
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 65,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "email-draft-label",
                htmlFor: "email-draft-preview",
                children: "Review or copy your prepared email"
            }, void 0, false, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 66,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                id: "email-draft-preview",
                className: "email-draft-text",
                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["emailDraftText"])(draft),
                readOnly: true,
                rows: 9
            }, void 0, false, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 67,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "email-draft-actions",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "button button-red",
                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createMailto"])(draft),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 68,
                                columnNumber: 102
                            }, this),
                            "Open email app"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/public-form.tsx",
                        lineNumber: 68,
                        columnNumber: 42
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "button button-outline",
                        type: "button",
                        onClick: copyEmail,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                size: 15
                            }, void 0, false, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 68,
                                columnNumber: 214
                            }, this),
                            "Copy email"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/public-form.tsx",
                        lineNumber: 68,
                        columnNumber: 138
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 68,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "If your email app doesn’t open, copy the draft above and paste it into a new email. Preparing a draft does not submit it."
            }, void 0, false, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 69,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "draft-edit-button",
                type: "button",
                onClick: ()=>{
                    setDraft(null);
                    setError('');
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                        size: 14
                    }, void 0, false, {
                        fileName: "[project]/src/components/public-form.tsx",
                        lineNumber: 70,
                        columnNumber: 107
                    }, this),
                    "Edit details"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 70,
                columnNumber: 5
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "form-error",
                role: "alert",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 71,
                columnNumber: 15
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/public-form.tsx",
        lineNumber: 61,
        columnNumber: 21
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        className: "form-card",
        onSubmit: prepareEmail,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: isSubmission ? 'Share an opportunity' : 'Let’s start a conversation'
            }, void 0, false, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 75,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: isSubmission ? 'Add the details below to prepare an email for our team.' : 'Write your message below, then send it using your own email app.'
            }, void 0, false, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 76,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "form-fields",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "form-field",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: `${kind}-name`,
                                children: [
                                    "Your name ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "*"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 78,
                                        columnNumber: 77
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 78,
                                columnNumber: 35
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: `${kind}-name`,
                                name: "name",
                                defaultValue: fields.current.name || '',
                                placeholder: "First and last name",
                                autoComplete: "name",
                                required: true,
                                minLength: 2,
                                maxLength: 100
                            }, void 0, false, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 78,
                                columnNumber: 99
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/public-form.tsx",
                        lineNumber: 78,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "form-field",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: `${kind}-email`,
                                children: [
                                    "Reply email address ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "*"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 79,
                                        columnNumber: 88
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 79,
                                columnNumber: 35
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: `${kind}-email`,
                                name: "email",
                                type: "email",
                                defaultValue: fields.current.email || '',
                                placeholder: "you@example.com",
                                autoComplete: "email",
                                required: true,
                                maxLength: 254
                            }, void 0, false, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 79,
                                columnNumber: 110
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/public-form.tsx",
                        lineNumber: 79,
                        columnNumber: 7
                    }, this),
                    isSubmission ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "form-field full",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "submit-title",
                                        children: [
                                            "Opportunity title ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "*"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/public-form.tsx",
                                                lineNumber: 81,
                                                columnNumber: 90
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 81,
                                        columnNumber: 42
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        id: "submit-title",
                                        name: "title",
                                        defaultValue: fields.current.title || '',
                                        placeholder: "e.g. Graduate internship at your organisation",
                                        required: true,
                                        minLength: 5,
                                        maxLength: 250
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 81,
                                        columnNumber: 112
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 81,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "form-field full",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "submit-category",
                                        children: [
                                            "Category ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "*"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/public-form.tsx",
                                                lineNumber: 82,
                                                columnNumber: 84
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 82,
                                        columnNumber: 42
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        id: "submit-category",
                                        name: "category",
                                        required: true,
                                        defaultValue: fields.current.category || '',
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                disabled: true,
                                                children: "Choose the best fit"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/public-form.tsx",
                                                lineNumber: 82,
                                                columnNumber: 205
                                            }, this),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"].map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: category.slug,
                                                    children: category.label
                                                }, category.slug, false, {
                                                    fileName: "[project]/src/components/public-form.tsx",
                                                    lineNumber: 82,
                                                    columnNumber: 287
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 82,
                                        columnNumber: 106
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 82,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "form-field full",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "submit-url",
                                        children: [
                                            "Official application link ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "*"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/public-form.tsx",
                                                lineNumber: 83,
                                                columnNumber: 96
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 83,
                                        columnNumber: 42
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        id: "submit-url",
                                        name: "url",
                                        type: "url",
                                        defaultValue: fields.current.url || '',
                                        placeholder: "https://your-organisation.com/opportunity",
                                        required: true,
                                        maxLength: 2000
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 83,
                                        columnNumber: 118
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 83,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "form-field full",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "submit-description",
                                        children: [
                                            "Opportunity details ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "*"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/public-form.tsx",
                                                lineNumber: 84,
                                                columnNumber: 98
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 84,
                                        columnNumber: 42
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                        id: "submit-description",
                                        name: "description",
                                        defaultValue: fields.current.description || '',
                                        placeholder: "Who can apply? What are the benefits, location, and deadline? Include anything that helps someone take the next step.",
                                        required: true,
                                        minLength: 20,
                                        maxLength: 8000,
                                        rows: 5
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 84,
                                        columnNumber: 120
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 84,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/public-form.tsx",
                        lineNumber: 80,
                        columnNumber: 23
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "form-field full",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "contact-subject",
                                        children: [
                                            "What’s on your mind? ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "*"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/public-form.tsx",
                                                lineNumber: 86,
                                                columnNumber: 96
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 86,
                                        columnNumber: 42
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        id: "contact-subject",
                                        name: "subject",
                                        placeholder: "A question, partnership, or listing correction…",
                                        defaultValue: fields.current.subject || '',
                                        required: true,
                                        minLength: 3,
                                        maxLength: 250
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 86,
                                        columnNumber: 118
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 86,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "form-field full",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "contact-message",
                                        children: [
                                            "Your message ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "*"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/public-form.tsx",
                                                lineNumber: 87,
                                                columnNumber: 88
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 87,
                                        columnNumber: 42
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                        id: "contact-message",
                                        name: "message",
                                        defaultValue: fields.current.message || '',
                                        placeholder: "Tell us a little more…",
                                        required: true,
                                        minLength: 10,
                                        maxLength: 8000,
                                        rows: 6
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public-form.tsx",
                                        lineNumber: 87,
                                        columnNumber: 110
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/public-form.tsx",
                                lineNumber: 87,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/public-form.tsx",
                        lineNumber: 85,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 77,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "form-privacy",
                children: [
                    "Your details stay in this page until you choose to send the prepared email. This website does not submit or store this form. ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/privacy",
                        children: "Privacy policy"
                    }, void 0, false, {
                        fileName: "[project]/src/components/public-form.tsx",
                        lineNumber: 90,
                        columnNumber: 158
                    }, this),
                    "."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 90,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "button button-red form-submit",
                type: "submit",
                children: [
                    "Prepare email ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/src/components/public-form.tsx",
                        lineNumber: 91,
                        columnNumber: 83
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 91,
                columnNumber: 5
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "form-error",
                role: "alert",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/public-form.tsx",
                lineNumber: 92,
                columnNumber: 15
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/public-form.tsx",
        lineNumber: 74,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/lib/application-plan.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applicationPlanKey",
    ()=>applicationPlanKey,
    "applicationSteps",
    ()=>applicationSteps,
    "parseApplicationPlan",
    ()=>parseApplicationPlan,
    "planChangedEvent",
    ()=>planChangedEvent
]);
const applicationSteps = [
    {
        id: 'source',
        label: 'Read the official listing',
        description: 'Confirm that the opportunity is still available.'
    },
    {
        id: 'eligibility',
        label: 'Check eligibility and the deadline',
        description: 'Confirm requirements and the provider’s time zone.'
    },
    {
        id: 'documents',
        label: 'Prepare the required documents',
        description: 'Tailor your CV, statements, references, or portfolio.'
    },
    {
        id: 'submitted',
        label: 'I submitted through the provider',
        description: 'Tick this only after you have sent your application.'
    }
];
const planChangedEvent = 'future-finder:application-plan-changed';
function applicationPlanKey(slug) {
    return `future-finder:application-plan:${slug}`;
}
function parseApplicationPlan(value) {
    if (!value) return [];
    try {
        const parsed = JSON.parse(value);
        if (!Array.isArray(parsed)) return [];
        return applicationSteps.filter((step)=>parsed.includes(step.id)).map((step)=>step.id);
    } catch  {
        return [];
    }
}
}),
"[project]/src/lib/courses.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSortedCourses",
    ()=>getSortedCourses,
    "verifiedCourses",
    ()=>verifiedCourses
]);
const verifiedCourses = [
    // ══════════════════════════════════════════════════════════════════════════
    // GENERATION GHANA — 6 VERIFIED FREE EMPLOYMENT BOOTCAMPS (ghana.generation.org)
    // ══════════════════════════════════════════════════════════════════════════
    {
        id: 'gen-ghana-aws-cloud-intensive',
        title: 'Generation Ghana: AWS Cloud Intensive (Cloud Computing & AI)',
        provider: 'Generation Ghana × Azubi Africa × Mastercard Foundation',
        platformGroup: 'Generation Ghana',
        topic: 'Networking & Cloud',
        pricing: 'Free',
        costLabel: '100% Free + 12-Week Job Placement Sprint',
        duration: '14 Weeks Online (Mon–Fri) + Placement',
        level: 'Beginner–Intermediate',
        credential: 'AWS Cloud Essentials & Amazon Q Developer Knowledge Badges',
        image: '/images/courses/gen-ghana-aws-cloud-intensive.jpg',
        imageAlt: 'Generation Ghana AWS Cloud Intensive Cloud Computing and AI bootcamp banner',
        description: 'A free, two-phase employment pathway for Ghanaian youth (ages 18–35) combining 14 weeks of hands-on Linux, AWS, Terraform IaC, CI/CD, and Generative AI training with a 3-month employer placement sprint.',
        skills: [
            'AWS Cloud & Linux',
            'Terraform & CI/CD',
            'Amazon Q & GenAI',
            'Job Placement Coaching'
        ],
        url: 'https://ghana.generation.org/programs/aws-cloud-intensive/',
        featuredOnHome: true
    },
    {
        id: 'gen-ghana-web-developer',
        title: 'Generation Ghana: Full-Stack Web Developer Bootcamp',
        provider: 'Generation Ghana × Mastercard Foundation (GROW)',
        platformGroup: 'Generation Ghana',
        topic: 'Programming & Web',
        pricing: 'Free',
        costLabel: '100% Free + Employer & Freelance Matching',
        duration: '12 Weeks In-Person (Mon–Fri, 9am–4pm)',
        level: 'Beginner–Intermediate',
        credential: 'Generation Ghana Certificate + 1-on-1 Career Mentorship',
        image: '/images/courses/gen-ghana-web-developer.jpg',
        imageAlt: 'Generation Ghana Full-Stack Web Developer Bootcamp in Accra banner',
        description: 'Open free-of-charge to youth aged 18–35 in Greater Accra—master HTML, CSS, JavaScript, React, Node.js, REST APIs, Python & Linux foundations, Git/GitHub, Jest testing, and Agile team delivery.',
        skills: [
            'JavaScript & React',
            'Node.js & REST APIs',
            'Python, Linux & Git',
            'Agile & CV Coaching'
        ],
        url: 'https://ghana.generation.org/programs/web-developer',
        featuredOnHome: true
    },
    {
        id: 'gen-ghana-data-analyst',
        title: 'Generation Ghana: Data Analyst Bootcamp (Accra & Kumasi)',
        provider: 'Generation Ghana × Mastercard Foundation',
        platformGroup: 'Generation Ghana',
        topic: 'AI & Data Science',
        pricing: 'Free',
        costLabel: '100% Free + In-Office & Upwork/Fiverr Coaching',
        duration: '14 Weeks Hybrid (Mon–Fri, 9am–4pm)',
        level: 'Beginner–Intermediate',
        credential: 'Generation Ghana Data Analyst Certificate + Portfolio',
        image: '/images/courses/gen-ghana-data-analyst.jpg',
        imageAlt: 'Generation Ghana Data Analyst Bootcamp in Accra and Kumasi banner',
        description: 'Clean, analyse, and visualise data across 14 weeks of hybrid training in Accra and Kumasi—covering Excel, SQL, Power BI, Python, statistics, ML foundations, and super-agent freelance mentorship.',
        skills: [
            'Excel & SQL',
            'Power BI Dashboards',
            'Python & Statistics',
            'Data Governance & ML'
        ],
        url: 'https://ghana.generation.org/programs/data-analyst/',
        featuredOnHome: true
    },
    {
        id: 'gen-ghana-data-analyst-upskill',
        title: 'Generation Ghana: Data Analyst Upskill (Weekend Part-Time)',
        provider: 'Generation Ghana × Mastercard Foundation',
        platformGroup: 'Generation Ghana',
        topic: 'AI & Data Science',
        pricing: 'Free',
        costLabel: '100% Free Part-Time Upskilling',
        duration: '8 Weeks Online (Sat & Sun 1pm–5pm + Async)',
        level: 'Intermediate',
        credential: 'Generation Ghana Certificate + Business Capstone Case Study',
        image: '/images/courses/gen-ghana-data-analyst-upskill.jpg',
        imageAlt: 'Generation Ghana Data Analyst Upskill weekend part-time programme banner',
        description: 'Designed for working professionals in Ghana (ages 23–35 with 3+ years experience)—weekend Microsoft Teams live classes plus Canvas LMS labs in Advanced Excel, SQL, Python, Power BI, and AI analytics.',
        skills: [
            'Advanced Excel & SQL',
            'Power BI Storytelling',
            'AI-Augmented Analytics',
            'Stakeholder Capstone'
        ],
        url: 'https://ghana.generation.org/programs/data-analyst-upskill/'
    },
    {
        id: 'gen-ghana-digital-marketing',
        title: 'Generation Ghana: Digital Marketing & Freelance Bootcamp',
        provider: 'Generation Ghana × Mastercard Foundation (GROW)',
        platformGroup: 'Generation Ghana',
        topic: 'Digital Marketing & SEO',
        pricing: 'Free',
        costLabel: '100% Free + Dedicated Placement Sprint',
        duration: '13–14 Weeks (Online or In-Person · Ages 18–35)',
        level: 'Beginner',
        credential: 'Generation Ghana Certificate + Client Campaign Portfolio',
        image: '/images/courses/gen-ghana-digital-marketing.jpg',
        imageAlt: 'Generation Ghana Digital Marketing and Freelance Bootcamp banner',
        description: 'Launch an agency, in-house, or remote freelance marketing career—hands-on training in SEO, SEM, Canva, WordPress, Mailchimp email funnels, Meta/Instagram campaigns, and ROI analytics.',
        skills: [
            'SEO & SEM',
            'Canva & WordPress',
            'Mailchimp & Social Ads',
            'Client Pitching & ROI'
        ],
        url: 'https://ghana.generation.org/programs/digital-marketing/'
    },
    {
        id: 'gen-ghana-digital-customer-service',
        title: 'Generation Ghana: Digital Customer Service Bootcamp',
        provider: 'Generation Ghana × Mastercard Foundation',
        platformGroup: 'Generation Ghana',
        topic: 'IT, CRM & Business Skills',
        pricing: 'Free',
        costLabel: '100% Free (SHS Certificate or Higher)',
        duration: '8 Weeks Online (Mon–Fri, 9am–5pm)',
        level: 'Beginner',
        credential: 'Generation Ghana Certificate + Employer Placement Support',
        image: '/images/courses/gen-ghana-digital-customer-service.jpg',
        imageAlt: 'Generation Ghana Digital Customer Service online bootcamp banner',
        description: 'Break into tech and remote global support with no prior experience required—covering omnichannel CRM ticketing, live chat/WhatsApp/email etiquette, Level-1 technical troubleshooting, and interview coaching.',
        skills: [
            'Omnichannel CRM Support',
            'Level-1 Tech Triage',
            'Client Retention & Sales',
            'Remote Work Readiness'
        ],
        url: 'https://ghana.generation.org/programs/digital-customer-service/'
    },
    // ══════════════════════════════════════════════════════════════════════════
    // GHANA & PAN-AFRICAN DIGITAL SKILLS INITIATIVES (100% FREE)
    // ══════════════════════════════════════════════════════════════════════════
    {
        id: 'omcp-ghana-phase-3-portal',
        title: 'One Million Coders Programme (OMCP) — Phase 3 Full Track',
        provider: 'Gov. of Ghana · Ministry of Communication & GI-KACE',
        platformGroup: 'One Million Coders & Ghana Telcos',
        topic: 'Programming & Web',
        pricing: 'Free',
        costLabel: '100% Free (Ghana Card Registration)',
        duration: '10–250 Hours · Online & 130 Centres',
        level: 'Beginner–Intermediate',
        credential: 'Official OMCP & Partner Globally Recognized Certifications',
        image: '/images/courses/omcp-ghana-portal.jpg',
        imageAlt: 'One Million Coders Programme Ghana Phase 3 free digital skills portal banner',
        description: 'Ghana’s flagship national digital skills programme—open free to students, NSS personnel, graduates, and workers across 30+ courses online and in 130 laptop-equipped centres across all 16 regions.',
        skills: [
            'Software Dev',
            'AI & Data',
            'Cybersecurity',
            'UI/UX & Marketing'
        ],
        url: 'https://onemillioncoders.gov.gh/',
        featuredOnHome: true
    },
    {
        id: 'mtn-skills-academy-digital-jobs',
        title: 'MTN Skills Academy: Digital Skills, Marketing, Coding & AI Job Board',
        provider: 'MTN Group (Ghana & Pan-African)',
        platformGroup: 'One Million Coders & Ghana Telcos',
        topic: 'IT, CRM & Business Skills',
        pricing: 'Free',
        costLabel: '100% Free + AI Job Matching',
        duration: 'Self-Paced · Mobile & Desktop',
        level: 'Beginner–Intermediate',
        credential: 'Authenticated MTN Skills Academy Digital Certificates',
        image: '/images/courses/mtn-skills-academy.jpg',
        imageAlt: 'MTN Skills Academy free digital skills and AI job board banner',
        description: 'Open to youth in Ghana and across Africa on any network—covering digital literacy, web coding, digital marketing, financial inclusion, data analytics, and an integrated AI-matched employer Job Board.',
        skills: [
            'Digital Literacy',
            'Digital Marketing',
            'Data & Coding',
            'Career Readiness'
        ],
        url: 'https://skillsacademy.mtn.com/',
        featuredOnHome: true
    },
    {
        id: 'telecel-startocode-ghana',
        title: 'Telecel Startocode × One Million Coders Digital Skills Track',
        provider: 'Telecel Group × Ministry of Communication (Ghana)',
        platformGroup: 'One Million Coders & Ghana Telcos',
        topic: 'Programming & Web',
        pricing: 'Free',
        costLabel: '100% Free Sponsored Access',
        duration: 'Self-Paced · Interactive Projects',
        level: 'Beginner',
        credential: 'Startocode & OMCP Digital Skills Completion Certificate',
        image: '/images/courses/telecel-startocode-ghana.jpg',
        imageAlt: 'Telecel Startocode and One Million Coders Ghana coding platform banner',
        description: 'Backed by Telecel Group’s commitment to train 100,000 young Ghanaians under One Million Coders—combining interactive coding lessons and practical digital projects for immediate job-market readiness.',
        skills: [
            'Web Foundations',
            'Interactive Coding',
            'Digital Problem-Solving',
            'Portfolio Projects'
        ],
        url: 'https://onemillioncoders.gov.gh/'
    },
    {
        id: 'omcp-ai-essentials-and-professional',
        title: 'One Million Coders: AI Essentials & AI Professional',
        provider: 'One Million Coders Portal (Ghana)',
        platformGroup: 'One Million Coders & Ghana Telcos',
        topic: 'AI & Data Science',
        pricing: 'Free',
        costLabel: '100% Free Online',
        duration: '4–8 Hours · Self-Paced Online',
        level: 'Beginner',
        credential: 'Official One Million Coders AI Certificate',
        image: '/images/courses/omcp-ai-professional.jpg',
        imageAlt: 'One Million Coders Ghana AI Essentials and AI Professional free course banner',
        description: 'Master practical Generative AI workflows on the official OMCP portal—automating repetitive tasks, analysing complex datasets, drafting professional communications, and evaluating AI outputs for accuracy and bias.',
        skills: [
            'Generative AI',
            'Workflow Automation',
            'Prompting',
            'AI Bias & Ethics'
        ],
        url: 'https://onemillioncoders.gov.gh/'
    },
    {
        id: 'omcp-backend-python-php-cpp',
        title: 'One Million Coders: Software Development (Python, PHP & C++)',
        provider: 'One Million Coders Portal (Ghana)',
        platformGroup: 'One Million Coders & Ghana Telcos',
        topic: 'Programming & Web',
        pricing: 'Free',
        costLabel: '100% Free Sponsored Training',
        duration: '42–70 Hours · Online & Hub Cohorts',
        level: 'Intermediate',
        credential: 'OMCP Software Engineer & Institute Aligned Certs',
        image: '/images/courses/omcp-software-dev.jpg',
        imageAlt: 'One Million Coders Ghana Back-End Python PHP and C++ software development banner',
        description: 'Build production server-side APIs, relational databases, and high-performance software across OMCP’s Back-End Python, Back-End PHP, and C++ Essentials 1, 2 & Advanced engineering tracks.',
        skills: [
            'Back-End Python',
            'PHP & REST APIs',
            'C++ OOP & STL',
            'Database Management'
        ],
        url: 'https://onemillioncoders.gov.gh/'
    },
    {
        id: 'omcp-cybersecurity-network-cdpo',
        title: 'One Million Coders: Cybersecurity, Network Support & Data Protection (CDPO)',
        provider: 'One Million Coders × Data Protection Commission & Cisco',
        platformGroup: 'One Million Coders & Ghana Telcos',
        topic: 'Cybersecurity',
        pricing: 'Free',
        costLabel: '100% Free Sponsored Track',
        duration: '10–70 Hours · Online & In-Person',
        level: 'Beginner–Intermediate',
        credential: 'Certified Cyber Security, CNST & Data Protection Officer (CDPO)',
        image: '/images/courses/omcp-cyber-cdpo.jpg',
        imageAlt: 'One Million Coders Cybersecurity Network Support and CDPO course banner',
        description: 'Train for high-demand security and compliance roles in Ghana through OMCP’s Certified Cyber Security Professional, Certified Network Support Technician (CNST), AWS Cloud Practitioner, and Certified Data Protection Officer tracks.',
        skills: [
            'Cyber Defense',
            'Data Protection Law',
            'Network Support (CNST)',
            'AWS Cloud Basics'
        ],
        url: 'https://onemillioncoders.gov.gh/'
    },
    // ══════════════════════════════════════════════════════════════════════════
    // CISCO NETWORKING ACADEMY (NETACAD) — 15 VERIFIED FREE DIGITAL & TECH COURSES
    // ══════════════════════════════════════════════════════════════════════════
    {
        id: 'cisco-intro-to-cybersecurity',
        title: 'Cisco Introduction to Cybersecurity',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Cybersecurity',
        pricing: 'Free',
        costLabel: '100% Free',
        duration: '6 Hours · 7 Labs',
        level: 'Beginner',
        credential: 'Official Cisco Digital Badge + Certificate of Completion',
        image: '/images/courses/cisco-intro-cybersecurity.jpg',
        imageAlt: 'Cisco NetAcad Introduction to Cybersecurity free online course banner',
        description: 'Explore cyber threats, social engineering, network vulnerabilities, and how organizations defend digital infrastructure—part of Cisco’s Junior Cybersecurity Analyst career path.',
        skills: [
            'Threat Detection',
            'Cyber Best Practices',
            'Network Security',
            'Data Privacy'
        ],
        url: 'https://www.netacad.com/courses/introduction-to-cybersecurity?courseLang=en-US',
        featuredOnHome: true
    },
    {
        id: 'cisco-computer-hardware-and-os-basics',
        title: 'Cisco Computer Hardware & Operating Systems Basics',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'IT, CRM & Business Skills',
        pricing: 'Free',
        costLabel: '100% Free Digital Literacy',
        duration: '18 Hours (6h Hardware + 12h OS)',
        level: 'Beginner',
        credential: '2 Official Cisco Digital Badges (CCST IT Support Aligned)',
        image: '/images/courses/cisco-hardware-os-basics.jpg',
        imageAlt: 'Cisco NetAcad Computer Hardware and Operating Systems Basics banner',
        description: 'Build rock-solid digital device fluency: PC, laptop, and smartphone components, hardware troubleshooting, Windows, macOS, Android/iOS, and basic Linux security.',
        skills: [
            'PC & Mobile Hardware',
            'Windows & Linux OS',
            'IT Troubleshooting',
            'Device Security'
        ],
        url: 'https://www.netacad.com/catalogs/learn'
    },
    {
        id: 'cisco-networking-basics',
        title: 'Cisco Networking Basics',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Networking & Cloud',
        pricing: 'Free',
        costLabel: '100% Free',
        duration: '22 Hours · Self-Paced',
        level: 'Beginner',
        credential: 'Official Cisco Digital Badge (CCST Networking Aligned)',
        image: '/images/courses/cisco-networking-basics.jpg',
        imageAlt: 'Cisco NetAcad Networking Basics free online course banner',
        description: 'Learn how computer networks operate, IPv4/IPv6 addressing, Ethernet, routers, wireless setup, and network troubleshooting using Cisco Packet Tracer.',
        skills: [
            'IPv4 & IPv6',
            'Wireless LANs',
            'Protocols',
            'Packet Tracer'
        ],
        url: 'https://www.netacad.com/courses/networking-basics?courseLang=en-US'
    },
    {
        id: 'cisco-ccna-intro-to-networks',
        title: 'Cisco CCNA: Introduction to Networks (ITN — Part 1)',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Networking & Cloud',
        pricing: 'Free',
        costLabel: 'Free Self-Paced Foundation',
        duration: '70 Hours · 90 Labs',
        level: 'Intermediate',
        credential: 'Cisco CCNA Module 1 Badge & Certificate',
        image: '/images/courses/cisco-ccna-itn.jpg',
        imageAlt: 'Cisco NetAcad CCNA Introduction to Networks ITN course banner',
        description: 'The official first module of the 3-part CCNA curriculum—covering OSI & TCP/IP models, IPv4 subnetting, IPv6 addressing, Ethernet switching, and Cisco IOS router configuration.',
        skills: [
            'Cisco IOS CLI',
            'Subnetting & VLSM',
            'OSI & TCP/IP',
            'Switch & Router Config'
        ],
        url: 'https://www.netacad.com/courses/ccna-introduction-networks?courseLang=en-US'
    },
    {
        id: 'cisco-python-essentials-1-2',
        title: 'Cisco Python Essentials 1 & 2 (Python Institute Aligned)',
        provider: 'Cisco NetAcad × Python Institute',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Programming & Web',
        pricing: 'Free',
        costLabel: 'Free + PCEP Exam Discount',
        duration: '70 Hours (30h + 40h)',
        level: 'Beginner–Intermediate',
        credential: 'Cisco Badges + PCEP Certification Discount Voucher',
        image: '/images/courses/cisco-python-essentials.jpg',
        imageAlt: 'Cisco NetAcad Python Essentials 1 and 2 free online course banner',
        description: 'Master Python programming from zero—data types, functions, OOP, modules, and exceptions—while preparing for PCEP & PCAP Python programmer certifications.',
        skills: [
            'Python 3',
            'Object-Oriented Programming',
            'Algorithms',
            'PCEP / PCAP Prep'
        ],
        url: 'https://www.netacad.com/courses/python-essentials-1?courseLang=en-US'
    },
    {
        id: 'cisco-javascript-essentials-1-2',
        title: 'Cisco JavaScript Essentials 1 & 2 (OpenEDG JS Institute)',
        provider: 'Cisco NetAcad × JS Institute',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Programming & Web',
        pricing: 'Free',
        costLabel: '100% Free Self-Paced',
        duration: '70 Hours (40h + 30h)',
        level: 'Beginner–Intermediate',
        credential: 'Cisco Digital Badges (JSE & JSA Certification Aligned)',
        image: '/images/courses/cisco-javascript-essentials.jpg',
        imageAlt: 'Cisco NetAcad JavaScript Essentials 1 and 2 free course banner',
        description: 'Learn modern JavaScript from core syntax, functions, and DOM manipulation to prototypes, classes, asynchronous promises, and front-end web engineering.',
        skills: [
            'Modern JavaScript (ES6+)',
            'DOM Manipulation',
            'Async & Promises',
            'JSE / JSA Prep'
        ],
        url: 'https://www.netacad.com/catalogs/learn/programming'
    },
    {
        id: 'cisco-linux-unhatched-and-essentials',
        title: 'Cisco NDG Linux Unhatched & Linux Essentials',
        provider: 'Cisco NetAcad × NDG',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'IT, CRM & Business Skills',
        pricing: 'Free',
        costLabel: '100% Free + Browser Linux VM',
        duration: '8–70 Hours · Built-In Linux CLI',
        level: 'Beginner',
        credential: 'Completion Certificate (LPI Linux Essentials Aligned)',
        image: '/images/courses/cisco-linux-essentials.jpg',
        imageAlt: 'Cisco NetAcad NDG Linux Unhatched and Linux Essentials free course banner',
        description: 'Practice real Linux command-line commands right inside your browser—file permissions, bash scripting, package management, users, and open-source server administration.',
        skills: [
            'Linux CLI & Bash',
            'File Permissions',
            'System Administration',
            'LPI Linux Prep'
        ],
        url: 'https://www.netacad.com/catalogs/learn'
    },
    {
        id: 'cisco-ethical-hacker',
        title: 'Cisco Ethical Hacker',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Cybersecurity',
        pricing: 'Free',
        costLabel: '100% Free',
        duration: '70 Hours · Hands-On Labs',
        level: 'Intermediate',
        credential: 'Official Cisco Ethical Hacker Digital Badge',
        image: '/images/courses/cisco-ethical-hacker.jpg',
        imageAlt: 'Cisco NetAcad Ethical Hacker free offensive security course banner',
        description: 'Learn offensive security methodologies—reconnaissance, vulnerability scanning, penetration testing, social engineering, and reporting—to uncover weaknesses before attackers do.',
        skills: [
            'Penetration Testing',
            'Vulnerability Scanning',
            'Web App Security',
            'Reporting'
        ],
        url: 'https://www.netacad.com/catalogs/learn'
    },
    {
        id: 'cisco-endpoint-and-network-defense',
        title: 'Cisco Endpoint Security & Network Defense',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Cybersecurity',
        pricing: 'Free',
        costLabel: '100% Free',
        duration: '54 Hours · 60 Labs',
        level: 'Beginner',
        credential: 'Cisco Digital Badges (CCST Cybersecurity Aligned)',
        image: '/images/courses/cisco-endpoint-network-defense.jpg',
        imageAlt: 'Cisco NetAcad Endpoint Security and Network Defense course banner',
        description: 'Configure Windows and Linux endpoint hardening, firewalls, access control lists, cloud security controls, public key cryptography, and alert triage.',
        skills: [
            'Linux & Windows Hardening',
            'Firewalls',
            'Cryptography',
            'Alert Triage'
        ],
        url: 'https://www.netacad.com/courses/endpoint-security?courseLang=en-US'
    },
    {
        id: 'cisco-cyber-threat-management',
        title: 'Cisco Cyber Threat Management',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Cybersecurity',
        pricing: 'Free',
        costLabel: '100% Free',
        duration: '16 Hours · 16 Labs',
        level: 'Beginner',
        credential: 'Official Cisco Cyber Threat Management Badge',
        image: '/images/courses/cisco-cyber-threat-management.jpg',
        imageAlt: 'Cisco NetAcad Cyber Threat Management free course banner',
        description: 'Build SOC analyst skills in cybersecurity governance, compliance frameworks, vulnerability assessment, risk management, disaster recovery, and NIST incident response.',
        skills: [
            'Threat Intelligence',
            'Risk & Governance',
            'Incident Response',
            'Vulnerability Mgmt'
        ],
        url: 'https://www.netacad.com/courses/cyber-threat-management?courseLang=en-US'
    },
    {
        id: 'cisco-data-science-with-python',
        title: 'Cisco Data Science Essentials with Python',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'AI & Data Science',
        pricing: 'Free',
        costLabel: '100% Free',
        duration: '40 Hours · 20 Labs',
        level: 'Intermediate',
        credential: 'Official Cisco Data Science Digital Badge',
        image: '/images/courses/cisco-data-science-python.jpg',
        imageAlt: 'Cisco NetAcad Data Science Essentials with Python free course banner',
        description: 'Project-based data science training using Python, Pandas, and Matplotlib to clean real CSV datasets, merge DataFrames, fit linear models, and tell clear visual stories.',
        skills: [
            'Pandas',
            'Matplotlib',
            'Data Cleaning',
            'Linear Modeling'
        ],
        url: 'https://www.netacad.com/courses/data-science-essentials-with-python?courseLang=en-US'
    },
    {
        id: 'cisco-data-analytics-essentials',
        title: 'Cisco Data Analytics Essentials (Excel, SQL & Tableau)',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'AI & Data Science',
        pricing: 'Free',
        costLabel: '100% Free',
        duration: '30 Hours · Self-Paced',
        level: 'Beginner',
        credential: 'Official Cisco Data Analytics Digital Badge',
        image: '/images/courses/cisco-data-analytics.jpg',
        imageAlt: 'Cisco NetAcad Data Analytics Essentials free online course banner',
        description: 'Learn the everyday toolkit of a junior data analyst: transforming data in Excel, querying relational databases with SQL, and building interactive dashboards in Tableau.',
        skills: [
            'SQL Queries',
            'Excel Analytics',
            'Tableau Dashboards',
            'Data Storytelling'
        ],
        url: 'https://www.netacad.com/courses/data-analytics-essentials?courseLang=en-US'
    },
    {
        id: 'cisco-apply-ai-collection',
        title: 'Cisco Apply AI & Modern AI Collection (5 Courses)',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'AI & Data Science',
        pricing: 'Free',
        costLabel: '100% Free',
        duration: '39 Hours · 5 Courses',
        level: 'Beginner',
        credential: 'Cisco AI Digital Badges (No Coding Required)',
        image: '/images/courses/cisco-apply-ai.jpg',
        imageAlt: 'Cisco NetAcad Apply AI 5-course collection banner',
        description: 'Includes Introduction to Modern AI, Prompt Like an Engineer, Build Your Resume with AI, Learn with AI, and Find Insights with AI using cloud and privacy-preserving local LLMs.',
        skills: [
            'Prompt Engineering',
            'Local & Cloud LLMs',
            'AI Resume Building',
            'Output Validation'
        ],
        url: 'https://www.netacad.com/learning-collections/apply-ai?courseLang=en-US'
    },
    {
        id: 'cisco-intro-iot-digital-transformation',
        title: 'Cisco Introduction to IoT & Digital Transformation',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Networking & Cloud',
        pricing: 'Free',
        costLabel: '100% Free',
        duration: '6 Hours · Packet Tracer IoT Labs',
        level: 'Beginner',
        credential: 'Official Cisco IoT Digital Badge',
        image: '/images/courses/cisco-intro-iot.jpg',
        imageAlt: 'Cisco NetAcad Introduction to IoT and Digital Transformation course banner',
        description: 'Discover how billions of sensors, microcontrollers, cloud networks, AI automation, and cybersecurity connect to power smart agriculture, energy grids, and digital businesses.',
        skills: [
            'IoT Sensors & Actuators',
            'Smart Networks',
            'Automation',
            'Digital Transformation'
        ],
        url: 'https://www.netacad.com/courses/introduction-iot?courseLang=en-US'
    },
    {
        id: 'cisco-getting-started-packet-tracer',
        title: 'Getting Started with Cisco Packet Tracer',
        provider: 'Cisco Networking Academy (NetAcad)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Networking & Cloud',
        pricing: 'Free',
        costLabel: 'Free + Free Software Download',
        duration: '2 Hours · Virtual Lab',
        level: 'Beginner',
        credential: 'Cisco Completion Badge + Packet Tracer Desktop App',
        image: '/images/courses/cisco-packet-tracer.jpg',
        imageAlt: 'Getting Started with Cisco Packet Tracer free course banner',
        description: 'Unlock and download Cisco Packet Tracer for Windows, macOS, or Linux and practice building virtual routers, switches, wireless LANs, and IoT smart networks with zero hardware cost.',
        skills: [
            'Network Simulation',
            'Router & Switch Lab',
            'IoT Topologies',
            'Troubleshooting'
        ],
        url: 'https://www.netacad.com/courses/getting-started-cisco-packet-tracer?courseLang=en-US'
    },
    // ══════════════════════════════════════════════════════════════════════════
    // DIGITAL MARKETING, DESIGN, NO-CODE, CRM & BUSINESS DIGITAL SKILLS (FREE)
    // ══════════════════════════════════════════════════════════════════════════
    {
        id: 'hubspot-digital-marketing-seo-crm',
        title: 'HubSpot Academy: Digital Marketing, SEO, Content & CRM Certifications',
        provider: 'HubSpot Academy',
        platformGroup: 'Marketing, Design & No-Code',
        topic: 'Digital Marketing & SEO',
        pricing: 'Free',
        costLabel: '100% Free Exam + Certificate',
        duration: '2–8 Hours per Certification',
        level: 'Beginner–Intermediate',
        credential: 'Globally Recognized HubSpot Certified Badges',
        image: '/images/courses/hubspot-digital-marketing-crm.jpg',
        imageAlt: 'HubSpot Academy free Digital Marketing SEO and CRM certifications banner',
        description: 'Earn employer-recognized certifications in Digital Marketing, Inbound Marketing, SEO, Social Media Strategy, Email Marketing, Sales Enablement, and HubSpot CRM—100% free from lessons to exam.',
        skills: [
            'Digital Marketing',
            'SEO & Content Strategy',
            'Social Media & Email',
            'HubSpot CRM'
        ],
        url: 'https://academy.hubspot.com/',
        featuredOnHome: true
    },
    {
        id: 'google-skillshop-analytics-and-ads',
        title: 'Google Skillshop: Google Analytics (GA4) & Google Ads Certifications',
        provider: 'Google Skillshop',
        platformGroup: 'Google, Skillshop & Coursera',
        topic: 'Digital Marketing & SEO',
        pricing: 'Free',
        costLabel: '100% Free Official Google Certs',
        duration: '3–6 Hours per Track',
        level: 'Beginner–Intermediate',
        credential: 'Official Verifiable Google Ads & GA4 Certifications',
        image: '/images/courses/google-skillshop-analytics-ads.jpg',
        imageAlt: 'Google Skillshop free Google Analytics GA4 and Google Ads certifications banner',
        description: 'Google’s official free training and certification exams for Google Analytics 4 (GA4), Google Search Ads, Display, Video, Shopping, and AI-Powered Performance Marketing.',
        skills: [
            'Google Analytics 4 (GA4)',
            'Search & Video Ads',
            'Conversion Tracking',
            'Performance Marketing'
        ],
        url: 'https://skillshop.withgoogle.com/',
        featuredOnHome: true
    },
    {
        id: 'canva-design-school-and-ai-cert',
        title: 'Canva Design School: Graphic Design, Branding & Canva AI Certification',
        provider: 'Canva Design School',
        platformGroup: 'Marketing, Design & No-Code',
        topic: 'UI/UX, Design & No-Code',
        pricing: 'Free',
        costLabel: '100% Free + Canva AI Certificate',
        duration: '1–5 Hours per Course',
        level: 'Beginner',
        credential: 'Official Canva Certificates (Including Canva AI)',
        image: '/images/courses/canva-design-school-ai.jpg',
        imageAlt: 'Canva Design School graphic design branding and Canva AI certification banner',
        description: 'Master typography, brand kits, social media graphics, pitch decks, video editing, and pass Canva’s official 20-question assessment to earn the Canva AI Certification.',
        skills: [
            'Graphic Design',
            'Brand Identity',
            'Canva AI Studio',
            'Social Media Visuals'
        ],
        url: 'https://www.canva.com/designschool/',
        featuredOnHome: true
    },
    {
        id: 'semrush-academy-seo-content',
        title: 'Semrush Academy: Technical SEO, Keyword Research & Content Marketing',
        provider: 'Semrush Academy',
        platformGroup: 'Marketing, Design & No-Code',
        topic: 'Digital Marketing & SEO',
        pricing: 'Free',
        costLabel: '100% Free Courses & Exams',
        duration: '1–4 Hours per Certification',
        level: 'Beginner–Intermediate',
        credential: 'Official Semrush SEO & Marketing Certificates',
        image: '/images/courses/semrush-seo-content-academy.jpg',
        imageAlt: 'Semrush Academy free Technical SEO and Content Marketing certifications banner',
        description: 'Learn practical search engine optimization—keyword research, on-page & technical SEO audits, backlink building, local SEO, and AI-assisted content strategy—with free certification exams.',
        skills: [
            'Keyword Research',
            'Technical SEO Audits',
            'Link Building',
            'Content Strategy'
        ],
        url: 'https://www.semrush.com/academy/'
    },
    {
        id: 'zapier-academy-no-code-automation',
        title: 'Zapier Academy: No-Code Workflow Automation & AI Builder Path',
        provider: 'Zapier Academy',
        platformGroup: 'Marketing, Design & No-Code',
        topic: 'UI/UX, Design & No-Code',
        pricing: 'Free',
        costLabel: '100% Free + LinkedIn Certificates',
        duration: '2–6 Hours · Hands-On',
        level: 'Beginner',
        credential: 'Shareable Zapier Automation & AI Builder Certificates',
        image: '/images/courses/zapier-no-code-automation.jpg',
        imageAlt: 'Zapier Academy free No-Code Workflow Automation and AI Builder banner',
        description: 'Build automated business systems without writing code—connecting Google Sheets, Gmail, Slack, CRMs, webhooks, and AI agents to save hours for startups and remote clients.',
        skills: [
            'No-Code Automation',
            'Webhooks & APIs',
            'AI Agent Workflows',
            'Business Ops'
        ],
        url: 'https://learn.zapier.com/'
    },
    {
        id: 'hp-life-digital-business-skills',
        title: 'HP LIFE: Digital Business, Social Media Marketing, Finance & AI',
        provider: 'HP Foundation (HP LIFE)',
        platformGroup: 'Marketing, Design & No-Code',
        topic: 'IT, CRM & Business Skills',
        pricing: 'Free',
        costLabel: '100% Free + Printable Certificate',
        duration: '30+ Bite-Sized Courses (1–2h each)',
        level: 'Beginner',
        credential: 'Official HP LIFE Certificate of Completion per Course',
        image: '/images/courses/hp-life-digital-business.jpg',
        imageAlt: 'HP LIFE free Digital Business Marketing Finance and AI courses banner',
        description: 'Over 30 practical, low-bandwidth courses for entrepreneurs, freelancers, and students covering AI for Beginners, Social Media Marketing, Selling Online, Cash Flow, Business Email, and Design Thinking.',
        skills: [
            'E-Commerce & Selling Online',
            'Cash Flow & Finance',
            'Business Communication',
            'AI for Business'
        ],
        url: 'https://www.life-global.org/'
    },
    {
        id: 'salesforce-trailhead-crm-admin-ai',
        title: 'Salesforce Trailhead: CRM Administration, Data & Agentforce AI',
        provider: 'Salesforce Trailhead',
        platformGroup: 'Salesforce Trailhead',
        topic: 'IT, CRM & Business Skills',
        pricing: 'Free',
        costLabel: 'Free Learning + Superbadges',
        duration: 'Self-Paced · Hands-On Playground',
        level: 'Beginner–Intermediate',
        credential: 'Verifiable Trailblazer Profile Badges & Superbadges',
        image: '/images/courses/salesforce-trailhead-crm.jpg',
        imageAlt: 'Salesforce Trailhead free CRM Administration and Agentforce AI badges banner',
        description: 'Learn the world’s #1 enterprise CRM in a free Salesforce Developer Playground—earning verifiable badges and real-world Superbadges in Sales Ops, CRM Admin, Data Cloud, and Agentforce AI.',
        skills: [
            'Salesforce CRM Admin',
            'Business Process Flows',
            'Reports & Dashboards',
            'Agentforce AI'
        ],
        url: 'https://trailhead.salesforce.com/'
    },
    // ══════════════════════════════════════════════════════════════════════════
    // CLOUD, AI AGENTS, GIT & COMPUTER SCIENCE PLATFORMS (FREE)
    // ══════════════════════════════════════════════════════════════════════════
    {
        id: 'oracle-university-oci-ai-foundations',
        title: 'Oracle University: OCI Cloud & Agentic AI Foundations Associate',
        provider: 'Oracle University (MyLearn)',
        platformGroup: 'IBM, AWS, Microsoft & Oracle',
        topic: 'Networking & Cloud',
        pricing: 'Free',
        costLabel: 'Free Course + Free Official Oracle Exam',
        duration: '8–15 Hours per Certification',
        level: 'Beginner',
        credential: 'Official Oracle Certified Foundations Associate (Free Exam)',
        image: '/images/courses/oracle-oci-ai-foundations.jpg',
        imageAlt: 'Oracle University free OCI Cloud and Agentic AI Foundations certification banner',
        description: 'Official Oracle Cloud Infrastructure (OCI), AI Foundations, and Agentic AI learning paths where both the video training and the official Oracle Associate Certification exams are 100% free.',
        skills: [
            'Oracle Cloud (OCI)',
            'Agentic AI Foundations',
            'Cloud Databases',
            'Official Oracle Cert'
        ],
        url: 'https://learn.oracle.com/'
    },
    {
        id: 'ibm-skillsbuild-ai-cyber-data',
        title: 'IBM SkillsBuild: AI, Cybersecurity & Data Credentials',
        provider: 'IBM SkillsBuild',
        platformGroup: 'IBM, AWS, Microsoft & Oracle',
        topic: 'AI & Data Science',
        pricing: 'Free',
        costLabel: '100% Free + Credly Badges',
        duration: '10–40 Hours per Path',
        level: 'Beginner',
        credential: 'Official Verifiable IBM Digital Credentials (Credly)',
        image: '/images/courses/ibm-skillsbuild-ai-cyber.jpg',
        imageAlt: 'IBM SkillsBuild free AI cybersecurity and data credentials banner',
        description: 'Open-access IBM learning paths covering Artificial Intelligence Fundamentals, Cybersecurity Fundamentals, Data Analytics, Cloud Computing, and workplace readiness—with zero tuition or card required.',
        skills: [
            'AI & Neural Networks',
            'SOC Basics',
            'Data Analysis',
            'Workplace Readiness'
        ],
        url: 'https://skillsbuild.org/'
    },
    {
        id: 'aws-cloud-practitioner-essentials',
        title: 'AWS Cloud Practitioner Essentials',
        provider: 'Amazon Web Services (AWS Skill Builder)',
        platformGroup: 'IBM, AWS, Microsoft & Oracle',
        topic: 'Networking & Cloud',
        pricing: 'Free',
        costLabel: 'Free Course (Exam $100 Optional)',
        duration: '6 Hours · Self-Paced',
        level: 'Beginner',
        credential: 'AWS Completion Record (Prepares for CLF-C02 Exam)',
        image: '/images/courses/aws-cloud-practitioner.jpg',
        imageAlt: 'AWS Cloud Practitioner Essentials free course on AWS Skill Builder banner',
        description: 'Amazon’s official cloud foundation course covering AWS global infrastructure, EC2 compute, S3 storage, RDS databases, IAM security, shared responsibility, and cloud pricing.',
        skills: [
            'AWS EC2 & S3',
            'Cloud Architecture',
            'IAM Security',
            'CLF-C02 Exam Prep'
        ],
        url: 'https://explore.skillbuilder.aws/'
    },
    {
        id: 'microsoft-learn-azure-ai',
        title: 'Microsoft Azure & Generative AI Fundamentals (AZ-900 / AI-900)',
        provider: 'Microsoft Learn',
        platformGroup: 'IBM, AWS, Microsoft & Oracle',
        topic: 'Networking & Cloud',
        pricing: 'Free',
        costLabel: '100% Free Learning Paths',
        duration: '12–24 Hours · Sandbox Labs',
        level: 'Beginner',
        credential: 'Microsoft Learn Trophies & Certification Prep',
        image: '/images/courses/microsoft-learn-ai-azure.jpg',
        imageAlt: 'Microsoft Learn Azure and Generative AI Fundamentals course banner',
        description: 'Interactive, browser-based Microsoft Learn modules with free Azure sandbox labs preparing you for Microsoft Certified: Azure Fundamentals (AZ-900) and Azure AI Fundamentals (AI-900).',
        skills: [
            'Microsoft Azure',
            'Generative AI',
            'Cloud Governance',
            'AZ-900 / AI-900'
        ],
        url: 'https://learn.microsoft.com/'
    },
    {
        id: 'github-skills-git-and-actions',
        title: 'GitHub Skills: Interactive Git, Pull Requests, Markdown & Actions',
        provider: 'GitHub Skills',
        platformGroup: 'Harvard, GitHub, Kaggle & freeCodeCamp',
        topic: 'Programming & Web',
        pricing: 'Free',
        costLabel: '100% Free Hands-On Repo Labs',
        duration: '1–2 Hours per Course',
        level: 'Beginner–Intermediate',
        credential: 'Public GitHub Repository Portfolio Proof',
        image: '/images/courses/github-skills-git-actions.jpg',
        imageAlt: 'GitHub Skills interactive Git Pull Requests and GitHub Actions course banner',
        description: 'Learn essential software collaboration directly inside real GitHub repositories with automated feedback—covering Git commits, branches, pull requests, merge conflicts, GitHub Copilot, and CI/CD Actions.',
        skills: [
            'Git & Version Control',
            'Pull Requests',
            'GitHub Actions CI/CD',
            'Open-Source Workflow'
        ],
        url: 'https://skills.github.com/'
    },
    {
        id: 'huggingface-llm-and-ai-agents',
        title: 'Hugging Face Learn: LLM, NLP & AI Agents Certification Courses',
        provider: 'Hugging Face Learn',
        platformGroup: 'Harvard, GitHub, Kaggle & freeCodeCamp',
        topic: 'AI & Data Science',
        pricing: 'Free',
        costLabel: '100% Free + Verified Certificate',
        duration: '15–25 Hours · Hands-On Python',
        level: 'Intermediate',
        credential: 'Free Verified Hugging Face Course Certificates',
        image: '/images/courses/huggingface-llm-agents.jpg',
        imageAlt: 'Hugging Face Learn free LLM and AI Agents certification course banner',
        description: 'Build real AI agents, fine-tune open-weight Transformers, use tool-calling & MCP, and deploy AI apps on Hugging Face Spaces—earning free verified certificates upon completing the hands-on assignments.',
        skills: [
            'AI Agents & Tool Calling',
            'Open-Source LLMs',
            'Transformers & Fine-Tuning',
            'Model Deployment'
        ],
        url: 'https://huggingface.co/learn'
    },
    {
        id: 'kaggle-learn-python-sql-ml',
        title: 'Kaggle Learn: Python, Intro/Advanced SQL, Pandas & Machine Learning',
        provider: 'Kaggle (Google)',
        platformGroup: 'Harvard, GitHub, Kaggle & freeCodeCamp',
        topic: 'AI & Data Science',
        pricing: 'Free',
        costLabel: '100% Free + Kaggle Certificates',
        duration: '~4 Hours per Micro-Course',
        level: 'Beginner–Intermediate',
        credential: 'Free Shareable Kaggle Completion Certificates',
        image: '/images/courses/kaggle-learn-data-microcourses.jpg',
        imageAlt: 'Kaggle Learn free Python SQL Pandas and Machine Learning micro-courses banner',
        description: 'Fast, zero-setup browser coding notebooks with free GPU access—earn shareable certificates across 15+ micro-courses including Python, SQL, Pandas, Data Cleaning, Feature Engineering, and Intro to Deep Learning.',
        skills: [
            'Python & Pandas',
            'SQL & BigQuery',
            'Feature Engineering',
            'Intro to ML'
        ],
        url: 'https://www.kaggle.com/learn'
    },
    {
        id: 'harvard-cs50x-computer-science',
        title: 'CS50x: Introduction to Computer Science',
        provider: 'Harvard University (CS50 OpenCourseWare)',
        platformGroup: 'Harvard, GitHub, Kaggle & freeCodeCamp',
        topic: 'Programming & Web',
        pricing: 'Free',
        costLabel: 'Free (+ Free CS50 Certificate)',
        duration: '11 Weeks · Self-Paced',
        level: 'Beginner–Intermediate',
        credential: 'Free Harvard CS50 Certificate (Optional $149 edX Verified)',
        image: '/images/courses/harvard-cs50x.jpg',
        imageAlt: 'Harvard University CS50x Introduction to Computer Science course banner',
        description: 'Harvard’s world-renowned foundational computer science course taught by Prof. David J. Malan—covering C, arrays, memory, data structures, Python, SQL, HTML/CSS/JS, Flask, and AI.',
        skills: [
            'C & Memory',
            'Data Structures',
            'Python & SQL',
            'Full-Stack Web'
        ],
        url: 'https://cs50.harvard.edu/x/'
    },
    {
        id: 'freecodecamp-verified-certifications',
        title: 'Full-Stack Web Development, JavaScript & Python Certifications',
        provider: 'freeCodeCamp.org',
        platformGroup: 'Harvard, GitHub, Kaggle & freeCodeCamp',
        topic: 'Programming & Web',
        pricing: 'Free',
        costLabel: '100% Free + Verified Certs',
        duration: '300 Hours per Certification',
        level: 'Beginner–Intermediate',
        credential: 'Permanently Free Employer-Verifiable Certifications',
        image: '/images/courses/freecodecamp-fullstack.jpg',
        imageAlt: 'freeCodeCamp free full-stack web JavaScript and Python certifications banner',
        description: 'Build 5 capstone coding projects per track directly in your browser to earn free verified certifications in Responsive Web Design, JavaScript Algorithms, Front-End Libraries, and Scientific Computing with Python.',
        skills: [
            'HTML, CSS & React',
            'JavaScript & Node.js',
            'Relational Databases',
            'Python'
        ],
        url: 'https://www.freecodecamp.org/'
    },
    {
        id: 'google-cloud-digital-leader-genai',
        title: 'Google Cloud Digital Leader & Introduction to Generative AI',
        provider: 'Google Cloud Skills Boost',
        platformGroup: 'Google, Skillshop & Coursera',
        topic: 'AI & Data Science',
        pricing: 'Free',
        costLabel: 'Free Courses + Skill Badges',
        duration: '15 Hours · Self-Paced',
        level: 'Beginner',
        credential: 'Official Google Cloud Skill Badges',
        image: '/images/courses/google-cloud-skills-boost.jpg',
        imageAlt: 'Google Cloud Skills Boost Generative AI and Cloud Digital Leader banner',
        description: 'Google Cloud’s official foundational learning path covering Large Language Models, responsible AI principles, Vertex AI studio concepts, and modern cloud infrastructure.',
        skills: [
            'Generative AI',
            'Large Language Models',
            'Google Cloud Platform',
            'Cloud Strategy'
        ],
        url: 'https://www.cloudskillsboost.google/'
    },
    // ══════════════════════════════════════════════════════════════════════════
    // VERIFIED PAID / FINANCIAL-AID ELIGIBLE PROFESSIONAL CERTIFICATES
    // ══════════════════════════════════════════════════════════════════════════
    {
        id: 'cisco-u-ccna-200-301-paid',
        title: 'Cisco U.: Implementing & Administering Cisco Solutions (CCNA 200-301)',
        provider: 'Cisco U. (Official Paid Path)',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Networking & Cloud',
        pricing: 'Paid',
        costLabel: 'Paid Subscription · Exam $300 USD',
        duration: '37.5 Hours · 31 Virtual Labs',
        level: 'Beginner–Intermediate',
        credential: '30 Cisco CE Credits + Full 200-301 CCNA Exam Readiness',
        image: '/images/courses/cisco-u-ccna-paid.jpg',
        imageAlt: 'Cisco U Implementing and Administering Cisco Solutions CCNA paid path banner',
        description: 'Cisco’s complete commercial certification path with browser-based Cisco IOS labs covering OSPF dynamic routing, VLANs, Spanning Tree, EtherChannel, ACLs, WAN, wireless controllers, and network automation.',
        skills: [
            'OSPF & VLANs',
            'Spanning Tree & EtherChannel',
            'ACLs & Wireless',
            'CCNA 200-301'
        ],
        url: 'https://u.cisco.com/paths/implementing-administering-cisco-solutions-248'
    },
    {
        id: 'cisco-cyberops-associate-paid',
        title: 'Cisco CyberOps Associate + NDG Live SOC Labs (200-201 CBROPS)',
        provider: 'Cisco NetAcad Partner & Cisco U.',
        platformGroup: 'Cisco NetAcad & Cisco U.',
        topic: 'Cybersecurity',
        pricing: 'Paid',
        costLabel: 'Paid Academy / ~$40 NDG Labs · Exam $300',
        duration: '70 Hours · 46 Live SOC Labs',
        level: 'Intermediate',
        credential: 'Prepares for Cisco Certified Cybersecurity Associate (200-201)',
        image: '/images/courses/cisco-cyberops-paid.jpg',
        imageAlt: 'Cisco CyberOps Associate paid instructor-led and NDG virtual SOC labs banner',
        description: 'Hands-on Security Operations Center (SOC) training delivered via accredited Cisco Academies and Cisco U. with live NDG virtual machines for SIEM log correlation, Wireshark PCAP forensics, and NIST incident response.',
        skills: [
            'SIEM & Splunk',
            'PCAP Traffic Forensics',
            'IDS / Suricata',
            'Incident Response'
        ],
        url: 'https://www.netacad.com/courses/cyberops-associate?courseLang=en-US'
    },
    {
        id: 'alx-africa-tech-career-programs',
        title: 'ALX Africa: Software Engineering, Data Science & AI Career Essentials',
        provider: 'ALX Africa (Mastercard Foundation Partner)',
        platformGroup: 'ALX Africa',
        topic: 'Programming & Web',
        pricing: 'Paid',
        costLabel: 'Paid Access ($5/mo or $49/yr Admin Fee)',
        duration: '3–12 Months · Cohort-Based',
        level: 'Beginner–Intermediate',
        credential: 'Internationally Recognized ALX Tech Certificate',
        image: '/images/courses/alx-africa-tech-programs.jpg',
        imageAlt: 'ALX Africa Software Engineering Data Science and AI Career Essentials banner',
        description: 'Rigorous, project-driven African tech training across Accra, Lagos, Nairobi, and online—tuition is sponsored, with a low All-Access administration fee unlocking coding, cloud, data, and career placement support.',
        skills: [
            'Software Engineering',
            'AI Career Essentials',
            'AWS Cloud & Data',
            'Git & Portfolio'
        ],
        url: 'https://www.alxafrica.com/'
    },
    {
        id: 'google-ux-design-certificate-coursera',
        title: 'Google UX Design Professional Certificate (7-Course Figma Series)',
        provider: 'Google Career Certificates (Coursera)',
        platformGroup: 'Google, Skillshop & Coursera',
        topic: 'UI/UX, Design & No-Code',
        pricing: 'Paid',
        costLabel: 'Paid ($49/mo · Financial Aid Available)',
        duration: '~6 Months (<10h/week)',
        level: 'Beginner',
        credential: 'Google UX Design Certificate + 3 Portfolio Case Studies',
        image: '/images/courses/google-ux-design-coursera.jpg',
        imageAlt: 'Google UX Design Professional Certificate Figma prototyping banner',
        description: 'Master end-to-end UX & UI product design—user research, empathy maps, wireframing, interactive Figma prototypes, usability testing, and responsive mobile/web design—graduating with 3 job-ready portfolio projects.',
        skills: [
            'Figma Prototyping',
            'User Research',
            'Wireframing & UI Systems',
            'UX Portfolio'
        ],
        url: 'https://www.coursera.org/professional-certificates/google-ux-design'
    },
    {
        id: 'google-digital-marketing-ecommerce-coursera',
        title: 'Google Digital Marketing & E-Commerce Professional Certificate',
        provider: 'Google Career Certificates (Coursera)',
        platformGroup: 'Google, Skillshop & Coursera',
        topic: 'Digital Marketing & SEO',
        pricing: 'Paid',
        costLabel: 'Paid ($49/mo · Financial Aid Available)',
        duration: '~6 Months · 8 Courses',
        level: 'Beginner',
        credential: 'Shareable Google Digital Marketing & E-Commerce Certificate',
        image: '/images/courses/google-digital-marketing-coursera.jpg',
        imageAlt: 'Google Digital Marketing and E-Commerce Professional Certificate banner',
        description: 'Launch an e-commerce business or digital marketing career with hands-on practice in Canva, Shopify, HubSpot, Mailchimp, Google Ads, Google Analytics 4, SEO, and customer retention funnels.',
        skills: [
            'Shopify E-Commerce',
            'SEO & SEM',
            'Email Automation',
            'GA4 & Ad Campaigns'
        ],
        url: 'https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce'
    },
    {
        id: 'google-cybersecurity-certificate-coursera',
        title: 'Google Cybersecurity Professional Certificate (8-Course Series)',
        provider: 'Google Career Certificates (Coursera)',
        platformGroup: 'Google, Skillshop & Coursera',
        topic: 'Cybersecurity',
        pricing: 'Paid',
        costLabel: 'Paid ($39–$49/mo · Financial Aid Available)',
        duration: '~6 Months (170 Hours)',
        level: 'Beginner',
        credential: 'Google Career Certificate + CompTIA Security+ Discount',
        image: '/images/courses/google-cybersecurity-coursera.jpg',
        imageAlt: 'Google Cybersecurity Professional Certificate on Coursera banner',
        description: 'Taught by Google security engineers: 8 applied courses with hands-on labs in Python, Linux, SQL, Chronicle/Splunk SIEM, and Suricata IDS. Coursera Financial Aid is available for African applicants.',
        skills: [
            'SIEM (Splunk & Chronicle)',
            'Linux & Bash',
            'Python & SQL Security',
            'CompTIA Security+'
        ],
        url: 'https://www.coursera.org/professional-certificates/google-cybersecurity'
    },
    {
        id: 'google-data-analytics-certificate-coursera',
        title: 'Google Data Analytics Professional Certificate (9-Course Series)',
        provider: 'Google Career Certificates (Coursera)',
        platformGroup: 'Google, Skillshop & Coursera',
        topic: 'AI & Data Science',
        pricing: 'Paid',
        costLabel: 'Paid ($39–$49/mo · Financial Aid Available)',
        duration: '~6 Months (<10h/week)',
        level: 'Beginner',
        credential: 'Shareable Google Data Analytics Professional Certificate',
        image: '/images/courses/google-data-analytics-coursera.jpg',
        imageAlt: 'Google Data Analytics Professional Certificate on Coursera banner',
        description: 'Prepare for junior data analyst roles with end-to-end case studies in data cleaning, spreadsheets, SQL, R/Python programming, Tableau dashboards, and AI-assisted analytics.',
        skills: [
            'SQL & Spreadsheets',
            'Tableau Visualization',
            'R & Python Analysis',
            'Case Study Portfolio'
        ],
        url: 'https://www.coursera.org/professional-certificates/google-data-analytics'
    },
    {
        id: 'google-it-support-certificate-coursera',
        title: 'Google IT Support Professional Certificate',
        provider: 'Google Career Certificates (Coursera)',
        platformGroup: 'Google, Skillshop & Coursera',
        topic: 'IT, CRM & Business Skills',
        pricing: 'Paid',
        costLabel: 'Paid ($39–$49/mo · Financial Aid Available)',
        duration: '~6 Months (100+ Hours)',
        level: 'Beginner',
        credential: 'Google IT Support Certificate (CompTIA A+ Aligned)',
        image: '/images/courses/google-it-support-coursera.jpg',
        imageAlt: 'Google IT Support Professional Certificate on Coursera banner',
        description: 'Master day-to-day IT systems administration, TCP/IP networking, Linux command line, Windows OS troubleshooting, directory services, and security—no prior degree required.',
        skills: [
            'Systems Administration',
            'Linux CLI & Windows',
            'DNS & Networking',
            'CompTIA A+ Prep'
        ],
        url: 'https://www.coursera.org/professional-certificates/google-it-support'
    },
    {
        id: 'google-project-management-certificate-coursera',
        title: 'Google Project Management Professional Certificate',
        provider: 'Google Career Certificates (Coursera)',
        platformGroup: 'Google, Skillshop & Coursera',
        topic: 'IT, CRM & Business Skills',
        pricing: 'Paid',
        costLabel: 'Paid ($39–$49/mo · Financial Aid Available)',
        duration: '~6 Months (140+ Hours)',
        level: 'Beginner',
        credential: 'Google Certificate + 100+ PMI CAPM® Education Hours',
        image: '/images/courses/google-project-management-coursera.jpg',
        imageAlt: 'Google Project Management Professional Certificate on Coursera banner',
        description: 'Learn traditional Waterfall and Agile/Scrum project delivery, risk management, budgeting, procurement, and stakeholder leadership—qualifying directly toward PMI CAPM® certification.',
        skills: [
            'Agile & Scrum',
            'Project Documentation',
            'Risk & Budgeting',
            'PMI CAPM® Prep'
        ],
        url: 'https://www.coursera.org/professional-certificates/google-project-management'
    },
    {
        id: 'deeplearning-ai-machine-learning-coursera',
        title: 'Machine Learning Specialization (by Andrew Ng)',
        provider: 'DeepLearning.AI & Stanford Online (Coursera)',
        platformGroup: 'Google, Skillshop & Coursera',
        topic: 'AI & Data Science',
        pricing: 'Paid',
        costLabel: 'Paid Cert ($49/mo · Free Audit / Aid Available)',
        duration: '~3 Months · 3 Courses',
        level: 'Beginner–Intermediate',
        credential: 'DeepLearning.AI & Stanford Online Specialization Certificate',
        image: '/images/courses/deeplearning-ai-ml-coursera.jpg',
        imageAlt: 'DeepLearning AI Machine Learning Specialization by Andrew Ng banner',
        description: 'Build real machine learning models in Python using NumPy, scikit-learn, and TensorFlow—covering supervised regression/classification, neural networks, decision trees, clustering, and recommender systems.',
        skills: [
            'Scikit-Learn & TensorFlow',
            'Neural Networks',
            'Decision Trees & XGBoost',
            'Recommender Systems'
        ],
        url: 'https://www.coursera.org/specializations/machine-learning-introduction'
    }
];
const PLATFORM_PRIORITY = {
    'Generation Ghana': 0,
    'One Million Coders & Ghana Telcos': 1,
    'Cisco NetAcad & Cisco U.': 2,
    'Marketing, Design & No-Code': 3,
    'Google, Skillshop & Coursera': 4,
    'IBM, AWS, Microsoft & Oracle': 5,
    'Harvard, GitHub, Kaggle & freeCodeCamp': 6,
    'Salesforce Trailhead': 7,
    'ALX Africa': 8
};
function getSortedCourses() {
    return [
        ...verifiedCourses
    ].sort((a, b)=>{
        // Free courses strictly first, then One Million Coders/Ghana Telcos & Cisco NetAcad prioritized
        const freeDiff = Number(b.pricing === 'Free') - Number(a.pricing === 'Free');
        if (freeDiff !== 0) return freeDiff;
        return PLATFORM_PRIORITY[a.platformGroup] - PLATFORM_PRIORITY[b.platformGroup];
    });
}
}),
];

//# sourceMappingURL=src_0pvjwrlmvkras._.js.map