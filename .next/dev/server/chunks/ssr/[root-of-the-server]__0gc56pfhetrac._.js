module.exports=[(()=>{"use strict";return["[project]/src/app/resume/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ResumePage,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-rsc] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PrintResumeButton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/PrintResumeButton.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/portfolio.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const metadata = {
    title: "Resume / CV — Souvik Sarkar",
    description: "Printable CV for Souvik Sarkar — Photonics & Quantum Computing Researcher and ML/MLOps Engineer."
};
function ResumePage() {
    const selfProjects = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PROJECTS"].filter((p)=>!p.isCoursework);
    const courseworkProjects = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PROJECTS"].filter((p)=>p.isCoursework);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[var(--ps-surface-card)] px-4 py-8 text-black md:px-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "no-print mx-auto mb-6 flex max-w-[960px] flex-wrap items-center justify-between gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "ps-btn-secondary-light bg-white px-5 text-[15px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                className: "h-4 w-4",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 33,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Back to Portfolio"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 34,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PrintResumeButton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PrintResumeButton"], {}, void 0, false, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/resume/page.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "print-container mx-auto max-w-[960px] rounded-[8px] border border-[var(--ps-hairline-light)] bg-white p-8 md:p-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "border-b border-black/15 pb-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "type-display-lg text-black",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PROFILE"].name
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "type-heading-lg mt-1 text-[var(--ps-primary-pressed)]",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PROFILE"].tagline
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "type-caption-md mt-3 text-[var(--ps-body-light)]",
                                children: [
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PROFILE"].emails[0].value,
                                    " · ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PROFILE"].emails[1].value,
                                    " · github.com/",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PROFILE"].githubHandle,
                                    " · linkedin.com/in/",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PROFILE"].linkedinHandle
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mt-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black",
                                children: "Education"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 space-y-2.5",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EDUCATION"].map((edu)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "type-body-sm font-semibold text-black",
                                                        children: edu.degree
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 65,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "type-body-sm text-[var(--ps-body-light)]",
                                                        children: [
                                                            "— ",
                                                            edu.institute
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 68,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 64,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "type-caption-md shrink-0 font-medium text-black",
                                                children: [
                                                    edu.score,
                                                    " · ",
                                                    edu.years
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 72,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, edu.id, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 60,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 58,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mt-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black",
                                children: "Internship Experience"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-baseline justify-between gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "type-body-sm font-semibold text-black",
                                                children: [
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INTERNSHIP"].company,
                                                    " — ",
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INTERNSHIP"].role,
                                                    " (",
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INTERNSHIP"].location,
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 87,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "type-caption-md text-[var(--ps-mute-light)]",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INTERNSHIP"].period
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 90,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 86,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "mt-1.5 space-y-1",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INTERNSHIP"].bullets.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "type-caption-md text-[var(--ps-body-light)]",
                                                children: [
                                                    "• ",
                                                    b
                                                ]
                                            }, b, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 96,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 94,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 85,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mt-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black",
                                children: "Featured Research"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 106,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 space-y-4",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FEATURED_RESEARCH"].map((res)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap items-baseline justify-between gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "type-body-sm font-semibold text-black",
                                                        children: [
                                                            res.title,
                                                            " (",
                                                            res.badge,
                                                            ")"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 113,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "type-caption-md text-[var(--ps-mute-light)]",
                                                        children: res.period
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 116,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 112,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "mt-1.5 space-y-1",
                                                children: res.bullets.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "type-caption-md text-[var(--ps-body-light)]",
                                                        children: [
                                                            "• ",
                                                            b
                                                        ]
                                                    }, b, true, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 122,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 120,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, res.id, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 111,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 109,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mt-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black",
                                children: "Self Projects"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 space-y-3.5",
                                children: selfProjects.map((proj)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap items-baseline justify-between gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "type-body-sm font-semibold text-black",
                                                        children: proj.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 141,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "type-caption-md text-[var(--ps-mute-light)]",
                                                        children: proj.date
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 140,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "mt-1 space-y-1",
                                                children: proj.bullets.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "type-caption-md text-[var(--ps-body-light)]",
                                                        children: [
                                                            "• ",
                                                            b
                                                        ]
                                                    }, b, true, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 148,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 146,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, proj.id, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 139,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 137,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mt-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black",
                                children: "Coursework Projects"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 160,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 space-y-3",
                                children: courseworkProjects.map((proj)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap items-baseline justify-between gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "type-body-sm font-semibold text-black",
                                                        children: proj.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 167,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "type-caption-md text-[var(--ps-mute-light)]",
                                                        children: proj.date
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 168,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 166,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "mt-1 space-y-1",
                                                children: proj.bullets.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "type-caption-md text-[var(--ps-body-light)]",
                                                        children: [
                                                            "• ",
                                                            b
                                                        ]
                                                    }, b, true, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 174,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 172,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, proj.id, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 165,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 163,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 159,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mt-6 grid grid-cols-1 gap-6 md:grid-cols-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black",
                                        children: "Technical Skills"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 187,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-3 space-y-2",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SKILL_GROUPS"].map((group)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "type-caption-md text-[var(--ps-body-light)]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-semibold text-black",
                                                        children: [
                                                            group.title,
                                                            ":"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 193,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ",
                                                    group.items.join(", ")
                                                ]
                                            }, group.id, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 192,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 190,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 186,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black",
                                        children: "Achievements & Online Courses"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 201,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "mt-3 space-y-1.5",
                                        children: [
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ACHIEVEMENTS"].map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "type-caption-md text-[var(--ps-body-light)]",
                                                    children: [
                                                        "• ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-semibold text-black",
                                                            children: a.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/resume/page.tsx",
                                                            lineNumber: 207,
                                                            columnNumber: 21
                                                        }, this),
                                                        " — ",
                                                        a.tier
                                                    ]
                                                }, a.id, true, {
                                                    fileName: "[project]/src/app/resume/page.tsx",
                                                    lineNumber: 206,
                                                    columnNumber: 17
                                                }, this)),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ONLINE_COURSES"].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "type-caption-md text-[var(--ps-body-light)]",
                                                    children: [
                                                        "• ",
                                                        c
                                                    ]
                                                }, c, true, {
                                                    fileName: "[project]/src/app/resume/page.tsx",
                                                    lineNumber: 211,
                                                    columnNumber: 17
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 204,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 185,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mt-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black",
                                children: "Relevant Coursework"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 221,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 space-y-1.5",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RELEVANT_COURSEWORK"].map((cw)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "type-caption-md text-[var(--ps-body-light)]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-semibold text-black",
                                                children: [
                                                    cw.degree,
                                                    ":"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 227,
                                                columnNumber: 17
                                            }, this),
                                            " ",
                                            cw.courses.join(", ")
                                        ]
                                    }, cw.id, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 226,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 224,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 220,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mt-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "type-heading-md border-b border-black/10 pb-1.5 uppercase tracking-[0.6px] text-black",
                                children: "Teaching & Positions of Responsibility"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 236,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 space-y-1.5",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TEACHING_AND_LEADERSHIP"].map((exp)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "type-caption-md text-[var(--ps-body-light)]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-semibold text-black",
                                                        children: exp.role
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 246,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ·",
                                                    " ",
                                                    exp.organization,
                                                    exp.details ? ` (${exp.details.join(", ")})` : ""
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 245,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "type-caption-md shrink-0 text-[var(--ps-mute-light)]",
                                                children: exp.period
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 250,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, exp.id, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 241,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 239,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 235,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/resume/page.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/resume/page.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/PrintResumeButton.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PrintResumeButton",
    ()=>PrintResumeButton
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const PrintResumeButton = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call PrintResumeButton() from the server but PrintResumeButton is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/PrintResumeButton.tsx", "PrintResumeButton");
}),"[project]/src/components/PrintResumeButton.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PrintResumeButton$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/PrintResumeButton.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PrintResumeButton$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/data/portfolio.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ACHIEVEMENTS",
    ()=>ACHIEVEMENTS,
    "EDUCATION",
    ()=>EDUCATION,
    "FEATURED_RESEARCH",
    ()=>FEATURED_RESEARCH,
    "INTERNSHIP",
    ()=>INTERNSHIP,
    "ONLINE_COURSES",
    ()=>ONLINE_COURSES,
    "PROFILE",
    ()=>PROFILE,
    "PROJECTS",
    ()=>PROJECTS,
    "RELEVANT_COURSEWORK",
    ()=>RELEVANT_COURSEWORK,
    "SKILL_GROUPS",
    ()=>SKILL_GROUPS,
    "TEACHING_AND_LEADERSHIP",
    ()=>TEACHING_AND_LEADERSHIP
]);
const PROFILE = {
    name: "Souvik Sarkar",
    monogram: "SS",
    tagline: "Photonics & Quantum Computing Researcher | ML/MLOps Enthusiast",
    heroIntro: "MS(R) researcher at IIT Kanpur stabilizing optical cavities with FPGA PID control for high-fidelity ion-trap quantum gates, paired with end-to-end ML, MLOps, and AI agent systems.",
    aboutParagraphs: [
        "My work sits at the intersection of experimental quantum photonics and production-oriented machine learning. At the Indian Institute of Technology Kanpur, I investigate FPGA-based laser intensity stabilization and spectroscopy frequency locking to raise quantum gate fidelity in ion-trap architectures.",
        "Building on an M.Sc in Physics from Jamia Millia Islamia Central University and a B.Sc in Physics from the University of Calcutta, I pair mathematical modeling and quantum simulation (Qiskit, QuTiP, PennyLane, Strawberry Fields) with reproducible ML pipelines using ZenML, MLflow, DVC, FinBERT, and LLM agents."
    ],
    emails: [
        {
            label: "Institute Email",
            value: "souviksa23@iitk.ac.in"
        },
        {
            label: "Personal Email",
            value: "souvikiitk@gmail.com"
        }
    ],
    githubHandle: "souvikiitk",
    githubUrl: "https://github.com/souvikiitk",
    linkedinHandle: "souvik-sarkar1",
    linkedinUrl: "https://www.linkedin.com/in/souvik-sarkar1"
};
const EDUCATION = [
    {
        id: "msr-iitk",
        degree: "MS(R) Photonics Science & Engineering",
        shortLabel: "MS(R) Photonics · IIT Kanpur",
        institute: "Indian Institute of Technology Kanpur",
        score: "8.77 CGPA",
        years: "2023–Present",
        summary: "Graduate research focused on enhancing ion-trap quantum gate fidelity via FPGA/Arduino laser intensity stabilization and spectroscopy-based frequency locking.",
        courseworkGroup: "MS(R)",
        tier: "higher"
    },
    {
        id: "msc-jmi",
        degree: "M.Sc Physics",
        shortLabel: "M.Sc Physics · Jamia Millia Islamia",
        institute: "Jamia Millia Islamia Central University",
        score: "8.45 CGPA",
        years: "2020–2022",
        summary: "Master's specialization in advanced quantum mechanics, laser physics, quantum optics, computational physics in Python, and skyrmion spin dynamics.",
        courseworkGroup: "M.Sc",
        tier: "higher"
    },
    {
        id: "bsc-cu",
        degree: "B.Sc Physics",
        shortLabel: "B.Sc Physics · University of Calcutta",
        institute: "University of Calcutta",
        score: "65.25%",
        years: "2016–2020",
        summary: "Undergraduate foundation spanning mathematical physics, quantum and classical mechanics, optics, electronics, electromagnetism, and numerical analysis in C.",
        courseworkGroup: "B.Sc",
        tier: "higher"
    },
    {
        id: "wbchse-12",
        degree: "12th (Higher Secondary)",
        shortLabel: "12th · WBCHSE",
        institute: "West Bengal Council of Higher Secondary Education",
        score: "75.6%",
        years: "2013–2015",
        summary: "Higher secondary schooling under the West Bengal Council of Higher Secondary Education.",
        tier: "school"
    },
    {
        id: "wbbse-10",
        degree: "10th (Secondary)",
        shortLabel: "10th · WBBSE",
        institute: "West Bengal Board of Secondary Education",
        score: "65.57%",
        years: "2013",
        summary: "Secondary schooling under the West Bengal Board of Secondary Education.",
        tier: "school"
    }
];
const INTERNSHIP = {
    company: "Qulabs Software India Pvt Ltd",
    role: "Quantum Computing Intern",
    location: "Remote",
    period: "Feb 2022 – Aug 2022",
    bullets: [
        "Worked on Classical Mid Circuit measurements using QASM in IBM Quantum Backend.",
        "Worked on Gaussian Boson Sampling with Xanadu Borealis.",
        "Built a Continuous Variable Quantum Computing simulator to optimize photonic systems."
    ],
    tags: [
        "QASM",
        "IBM Quantum",
        "Xanadu Borealis",
        "Gaussian Boson Sampling",
        "CV Quantum"
    ]
};
const FEATURED_RESEARCH = [
    {
        id: "ion-trap-fpga",
        badge: "MS(R) Thesis",
        title: "Enhancing Quantum Gate Fidelity with FPGA for Ion Trap Quantum Computing",
        role: "Graduate Researcher · IIT Kanpur",
        period: "Dec 2023–Present",
        image: "/images/research-fpga-cavity.jpg",
        imageAlt: "Studio hardware render of a Fabry-Perot optical frequency-locking cavity coupled to an FPGA controller module",
        bullets: [
            "Stabilizing laser intensity to achieve high-fidelity quantum gate operations in ion trap systems.",
            "Implementing PID controllers on FPGA and Arduino for precise laser intensity regulation.",
            "Developing spectroscopy-based frequency locking techniques to enhance laser bandwidth stability."
        ],
        tags: [
            "Ion Trap",
            "FPGA",
            "Arduino",
            "PID Control",
            "Laser Spectroscopy"
        ]
    },
    {
        id: "skyrmion-dynamics",
        badge: "M.Sc Project",
        title: "Dynamics of Skyrmion",
        role: "Master's Researcher · Jamia Millia Islamia",
        period: "Jul 2021–Jun 2022",
        image: "/images/research-skyrmion.jpg",
        imageAlt: "Minimalist 3D visualization of a magnetic skyrmion spin texture and radial spin vectors",
        bullets: [
            "Performed mathematical modeling and simulations using magnetic Hamiltonians and the LLG Equation.",
            "Analyzed skyrmion radius changes and observed the skyrmion Hall effect through dynamic simulations."
        ],
        tags: [
            "LLG Equation",
            "Magnetic Hamiltonians",
            "Skyrmion Hall Effect",
            "Python"
        ]
    }
];
const PROJECTS = [
    {
        id: "nyc-taxi-mlops",
        title: "MLOps for New York City Taxi Fare Prediction",
        date: "Jan 2025",
        category: "MLOps & AI",
        filterCategories: [
            "MLOps & AI"
        ],
        badge: "MLOps Pipeline",
        image: "/images/project-taxi-mlops.jpg",
        imageAlt: "Minimalist 3D dark geospatial transit trajectories over Manhattan in PlayStation blue",
        bullets: [
            "Built an end-to-end ML pipeline using ZenML with modular steps for data loading, feature engineering, model training, and evaluation.",
            "Integrated MLflow experiment tracking to log metrics, parameters, and artifacts for model comparison.",
            "Deployed an interactive Streamlit app with a Folium map, enabling real-time fare predictions."
        ],
        tags: [
            "ZenML",
            "MLflow",
            "Streamlit",
            "Folium",
            "Python"
        ],
        repoUrl: "https://github.com/souvikiitk",
        isCoursework: false
    },
    {
        id: "reddit-sentiment-mlops",
        title: "MLOps for Sentiment Analysis Based on Reddit Comments",
        date: "Jun 2025",
        category: "MLOps & AI",
        filterCategories: [
            "MLOps & AI"
        ],
        badge: "NLP & DVC",
        image: "/images/project-reddit-sentiment.jpg",
        imageAlt: "Abstract dark glass data pipeline layers with glowing blue sentiment streams",
        bullets: [
            "Designed and implemented an end-to-end sentiment analysis pipeline using a Reddit comments dataset.",
            "Used NLTK for data preprocessing and automated data versioning and pipeline management with DVC.",
            "Built and deployed a Flask API for real-time sentiment inference."
        ],
        tags: [
            "NLTK",
            "DVC",
            "Flask",
            "Scikit-learn",
            "MLOps"
        ],
        repoUrl: "https://github.com/souvikiitk",
        isCoursework: false
    },
    {
        id: "finance-ai-agent",
        title: "Finance AI Agent",
        date: "Jul 2025",
        category: "MLOps & AI",
        filterCategories: [
            "MLOps & AI"
        ],
        badge: "MCP AI Agent",
        image: "/images/project-finance-agent.jpg",
        imageAlt: "Dark obsidian reasoning graph with glowing blue crystalline nodes and orbital rings",
        bullets: [
            "Developed a finance-focused AI agent integrating Groq API for LLM reasoning, with DuckDuckGo and yFinance for real-time data retrieval.",
            "Implemented memory and context retention for multi-turn interactions.",
            "Deployed via MCP server for modular agent-client communication."
        ],
        tags: [
            "Groq API",
            "MCP Server",
            "DuckDuckGo",
            "yFinance",
            "Agents"
        ],
        repoUrl: "https://github.com/souvikiitk",
        isCoursework: false
    },
    {
        id: "stock-sentiment-finbert",
        title: "Predicting Stock Price Fluctuations from Market Sentiment",
        date: "Aug 2025",
        category: "MLOps & AI",
        filterCategories: [
            "MLOps & AI"
        ],
        badge: "FinBERT · Opik",
        image: "/images/project-finbert-stock.jpg",
        imageAlt: "Sculpted dark surface with luminous blue predictive market regression waveforms",
        bullets: [
            "Fine-tuned FinBERT for regression on financial news data to predict market price fluctuations and improved performance over baseline models.",
            "Implemented experiment tracking with Comet Opik for hyperparameter tuning and performance analysis.",
            "Developed and deployed a Streamlit app integrated with a live News API for real-time predictions."
        ],
        tags: [
            "FinBERT",
            "Comet Opik",
            "Streamlit",
            "News API",
            "PyTorch"
        ],
        repoUrl: "https://github.com/souvikiitk",
        isCoursework: false
    },
    {
        id: "fpga-awg",
        title: "Arbitrary Wave Generator Based on FPGA",
        date: "Jun–Jul 2024",
        category: "Quantum & FPGA",
        filterCategories: [
            "Quantum & FPGA"
        ],
        badge: "FPGA · Verilog",
        image: "/images/project-fpga-awg.jpg",
        imageAlt: "Matte-black FPGA development module alongside an oscilloscope displaying blue sine, square, and triangle waves",
        bullets: [
            "Implemented a Numerically Controlled Oscillator (NCO) on FPGA for high-precision waveform generation.",
            "Utilized a lookup table (LUT) approach for efficient sine, square, and triangular wave synthesis."
        ],
        tags: [
            "FPGA",
            "Verilog",
            "NCO",
            "LUT",
            "Digital Hardware"
        ],
        repoUrl: "https://github.com/souvikiitk",
        isCoursework: false
    },
    {
        id: "cifar10-cs771",
        title: "CIFAR-10 Classification — CS771",
        date: "Nov 2024",
        category: "Coursework",
        filterCategories: [
            "Coursework",
            "MLOps & AI"
        ],
        badge: "CS771 · Coursework",
        svgKind: "cifar",
        imageAlt: "Geometric prototype cluster representation for lifelong CIFAR-10 learning",
        bullets: [
            "Implemented a Lifelong-with-Prototypes (LwP) classifier using EfficientNet-B3 for feature extraction and a PyTorch precomputation pipeline.",
            "Designed incremental learning strategies to reduce catastrophic forgetting, achieving ~85% average accuracy across two training/update sets."
        ],
        tags: [
            "PyTorch",
            "EfficientNet-B3",
            "Continual Learning",
            "CS771"
        ],
        repoUrl: "https://github.com/souvikiitk",
        isCoursework: true
    },
    {
        id: "emoji-text-cs771",
        title: "Emoji, Text-Sequence, Deep-Features Classification — CS771",
        date: "Oct 2024",
        category: "Coursework",
        filterCategories: [
            "Coursework",
            "MLOps & AI"
        ],
        badge: "CS771 · 98.97%",
        svgKind: "emoji",
        imageAlt: "Multi-modal sequence and feature fusion schematic",
        bullets: [
            "Built ML/DL models using PyTorch, TensorFlow, and scikit-learn experimenting with emoji2vec, one-hot encodings, LSTM, GRU, and Logistic Regression.",
            "Achieved 96.52% (emoticons), 98.36% (deep features), 88.75% (text sequence), and 98.97% combined accuracy via feature merging."
        ],
        tags: [
            "PyTorch",
            "TensorFlow",
            "LSTM / GRU",
            "emoji2vec",
            "CS771"
        ],
        repoUrl: "https://github.com/souvikiitk",
        isCoursework: true
    },
    {
        id: "vqa-phy676",
        title: "Variational Quantum Algorithms — PHY676",
        date: "Mar–Apr 2024",
        category: "Coursework",
        filterCategories: [
            "Coursework",
            "Quantum & FPGA"
        ],
        badge: "PHY676 · Quantum",
        svgKind: "vqa",
        imageAlt: "Parameterized variational quantum circuit and Ising lattice topology",
        bullets: [
            "Worked on QAOA, VQE, Quantum Annealing, and QUBO formulations for combinatorial optimization.",
            "Solved Ising chain problems with Qiskit and Qutip, and implemented quantum annealing on D-Wave's quantum solver."
        ],
        tags: [
            "Qiskit",
            "Qutip",
            "QAOA / VQE",
            "D-Wave QUBO",
            "PHY676"
        ],
        repoUrl: "https://github.com/souvikiitk",
        isCoursework: true
    },
    {
        id: "quantum-tunneling-ee683",
        title: "Simulation of Quantum Tunneling Phenomena — EE683",
        date: "Oct 2023",
        category: "Coursework",
        filterCategories: [
            "Coursework",
            "Quantum & FPGA"
        ],
        badge: "EE683 · Photonics",
        svgKind: "tunneling",
        imageAlt: "Time-evolving quantum wave packet transmission across potential barriers",
        bullets: [
            "Used the Finite Difference Direct Matrix Method to solve the spatial part and calculated time evolution of the wave packet.",
            "Simulated single barrier, double barrier, and moving barrier quantum tunneling scenarios."
        ],
        tags: [
            "Finite Difference",
            "Wave Packet",
            "Quantum Mechanics",
            "EE683"
        ],
        repoUrl: "https://github.com/souvikiitk",
        isCoursework: true
    }
];
const SKILL_GROUPS = [
    {
        id: "languages",
        title: "Languages",
        subtitle: "Systems, simulation & hardware description",
        items: [
            "Python",
            "C",
            "C++",
            "Verilog",
            "SystemVerilog"
        ]
    },
    {
        id: "frameworks-ml",
        title: "ML, Data & Analytics",
        subtitle: "Modeling, deep learning & BI tooling",
        items: [
            "Scikit-learn",
            "PyTorch",
            "TensorFlow",
            "SQL",
            "Tableau",
            "Power BI"
        ]
    },
    {
        id: "quantum",
        title: "Quantum Computing",
        subtitle: "Gate-based & continuous-variable stacks",
        items: [
            "Qiskit",
            "Qutip",
            "PennyLane",
            "Strawberry Fields"
        ]
    },
    {
        id: "mlops-hardware",
        title: "MLOps, Agents & Hardware",
        subtitle: "From reproducible pipelines to FPGA control",
        items: [
            "ZenML",
            "MLflow",
            "DVC",
            "Flask",
            "Streamlit",
            "Comet Opik",
            "Groq API",
            "MCP",
            "FPGA",
            "Arduino"
        ]
    }
];
const RELEVANT_COURSEWORK = [
    {
        id: "cw-msr",
        degree: "MS(R)",
        institute: "Indian Institute of Technology Kanpur",
        courses: [
            "Intro to Photonics",
            "Quantum and Wave Phenomena",
            "Quantum Technology",
            "Photonics Lab Techniques",
            "Intro to Machine Learning"
        ]
    },
    {
        id: "cw-msc",
        degree: "M.Sc",
        institute: "Jamia Millia Islamia Central University",
        courses: [
            "Advanced Quantum Mechanics",
            "Electronics",
            "Electrodynamics",
            "Nuclear Physics",
            "Laser & Photonics",
            "Computational Physics in Python",
            "Quantum Optics"
        ]
    },
    {
        id: "cw-bsc",
        degree: "B.Sc",
        institute: "University of Calcutta",
        courses: [
            "Mathematical Physics",
            "Quantum Mechanics",
            "Classical Mechanics",
            "Nuclear Physics",
            "Atomic Physics",
            "Optics",
            "Electronics",
            "Electromagnetism",
            "Numerical Analysis in C"
        ]
    }
];
const ACHIEVEMENTS = [
    {
        id: "ibm-fall-2022",
        title: "IBM Quantum Fall Challenge 2022",
        tier: "Intermediate Badge",
        detail: "Completed quantum computing circuit & algorithm challenges on IBM Quantum."
    },
    {
        id: "qiskit-gss-2022",
        title: "Qiskit Global Summer School 2022",
        tier: "Advanced Badge",
        detail: "Completed intensive curriculum and lab assessments in quantum simulation."
    }
];
const ONLINE_COURSES = [
    "Econometrics A-Z: Theories, Models, Functions, and Data",
    "Master Statistics & Machine Learning: Intuition, Math, Code"
];
const TEACHING_AND_LEADERSHIP = [
    {
        id: "ta-pse605",
        role: "Teaching Assistant — Photonics Lab Techniques (PSE605)",
        organization: "IIT Kanpur",
        period: "Jan–Apr 2024",
        category: "Teaching",
        details: [
            "Diode Laser Experiment",
            "Michelson Interferometer Experiment"
        ]
    },
    {
        id: "senator-iitk",
        role: "Senator, Student Senate",
        organization: "IIT Kanpur",
        period: "Apr 2025–Present",
        category: "Leadership"
    },
    {
        id: "inst-sec-acc",
        role: "Institute Secretary, Academic and Career Council",
        organization: "IIT Kanpur",
        period: "Apr 2025–Present",
        category: "Leadership"
    },
    {
        id: "mess-sec-h11",
        role: "Mess Secretary (Menu and Operations)",
        organization: "Hall of Residence 11, IIT Kanpur",
        period: "Feb 2025–Present",
        category: "Leadership"
    },
    {
        id: "dpgc-rep",
        role: "DPGC Student Representative",
        organization: "IIT Kanpur",
        period: "Oct 2024–Oct 2025",
        category: "Leadership"
    },
    {
        id: "manager-acc",
        role: "Manager, Academic and Career Council",
        organization: "IIT Kanpur",
        period: "Sep 2024–Apr 2025",
        category: "Leadership"
    },
    {
        id: "udghosh-2024",
        role: "Organiser of Hospitality, UDGHOSH 2024",
        organization: "IIT Kanpur",
        period: "Oct 2024",
        category: "Leadership"
    }
];
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/src/app/resume/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/resume/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0gc56pfhetrac._.js.map