import { r as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { J as Brain, K as CalendarClock, O as GraduationCap, U as Check, Y as BookOpen, Z as Bell, _ as Palette, l as Sun, m as Settings, nt as ArrowLeft, r as Upload, tt as ArrowRight, v as Moon } from "../_libs/lucide-react.mjs";
import { n as Mochi, t as Decorations } from "./Mochi-65MJnwMr.mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as themePacks, u as tutors } from "./mock-data-DvVuRF-9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/onboarding-CQGTY5RX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	"Welcome",
	"Appearance",
	"Theme color",
	"Notifications",
	"Class schedule",
	"Grade level",
	"Curriculum",
	"AI tutor"
];
var GRADES = [
	"6th",
	"7th",
	"8th",
	"9th",
	"10th",
	"11th",
	"12th"
];
var GENERAL_CURRICULA = [
	"Common Core",
	"State Standards",
	"IB",
	"AP",
	"Honors",
	"Other"
];
var MATH_CURRICULA = [
	"Saxon Math",
	"enVision Mathematics",
	"Other"
];
function Onboarding() {
	const [step, setStep] = (0, import_react.useState)(0);
	const [mode, setMode] = (0, import_react.useState)("system");
	const [theme, setTheme] = (0, import_react.useState)("pastel");
	const [notify, setNotify] = (0, import_react.useState)(true);
	const [grade, setGrade] = (0, import_react.useState)("8th");
	const [general, setGeneral] = (0, import_react.useState)("Common Core");
	const [math, setMath] = (0, import_react.useState)("enVision Mathematics");
	const [tutor, setTutor] = (0, import_react.useState)("coach");
	const last = step === STEPS.length - 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0 gradient-hero opacity-60",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Decorations, { dense: true }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col px-5 py-8 sm:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "text-xs font-bold text-muted-foreground",
							children: "StudySync"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-bold text-muted-foreground",
							children: [
								"Step ",
								step + 1,
								" of ",
								STEPS.length
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 h-2 overflow-hidden rounded-full bg-card/70",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full gradient-primary transition-[width] duration-500",
							style: { width: `${(step + 1) / STEPS.length * 100}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "animate-rise mt-8 flex-1 rounded-4xl glass p-6 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-2xl font-bold sm:text-3xl",
								children: STEPS[step]
							}),
							step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mochi, {
									className: "mx-auto h-40 w-40 text-primary",
									floating: true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-muted-foreground",
									children: "Hi! I’m Mochi. Let’s set up your study space together — it only takes a minute, and you can change anything later."
								})]
							}),
							step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 grid gap-3 sm:grid-cols-3",
								children: [
									{
										id: "light",
										label: "Light",
										Icon: Sun
									},
									{
										id: "dark",
										label: "Dark",
										Icon: Moon
									},
									{
										id: "system",
										label: "System",
										Icon: Settings
									}
								].map(({ id, label, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setMode(id),
									className: `card-lift rounded-3xl p-5 text-left ${mode === id ? "bg-primary-soft/70" : "bg-card/70"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										size: 20,
										className: "text-primary",
										"aria-hidden": true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-2 block text-sm font-bold",
										children: label
									})]
								}, id))
							}),
							step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 grid gap-3 sm:grid-cols-3",
								children: themePacks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setTheme(t.id),
									className: `card-lift rounded-3xl p-4 text-left ${theme === t.id ? "bg-primary-soft/70" : "bg-card/70"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex gap-1.5",
										children: t.swatches.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-6 w-6 rounded-full ${s}` }, i))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mt-3 flex items-center gap-1.5 text-sm font-bold",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, {
												size: 14,
												className: "text-primary",
												"aria-hidden": true
											}),
											" ",
											t.name
										]
									})]
								}, t.id))
							}),
							step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setNotify(!notify),
									className: `flex w-full items-center gap-3 rounded-3xl p-5 text-left ${notify ? "bg-success/60" : "bg-card/70"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
											size: 20,
											className: "text-primary",
											"aria-hidden": true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-sm font-bold",
												children: "Study & homework reminders"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground",
												children: "Gentle nudges before due dates and tests"
											})]
										}),
										notify && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											size: 18,
											className: "text-success-foreground",
											"aria-hidden": true
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "You can fine-tune notification types anytime in Preferences."
								})]
							}),
							step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 space-y-3",
								children: [
									"Period 1",
									"Period 2",
									"Period 3",
									"Period 4"
								].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 rounded-3xl bg-card/70 p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, {
											size: 16,
											className: "text-primary",
											"aria-hidden": true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-20 text-xs font-bold",
											children: p
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "sr-only",
											htmlFor: `${p}-class`,
											children: [p, " class name"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: `${p}-class`,
											placeholder: "Class name",
											maxLength: 60,
											className: "flex-1 rounded-2xl border border-border/70 bg-background/70 px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "sr-only",
											htmlFor: `${p}-time`,
											children: [p, " start time"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: `${p}-time`,
											placeholder: "8:15 AM",
											maxLength: 10,
											className: "w-28 rounded-2xl border border-border/70 bg-background/70 px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
										})
									]
								}, p))
							}),
							step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 flex flex-wrap gap-2",
								children: GRADES.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setGrade(g),
									className: `inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold ${grade === g ? "gradient-primary text-primary-foreground" : "bg-card/70"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
											size: 15,
											"aria-hidden": true
										}),
										" ",
										g
									]
								}, g))
							}),
							step === 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 space-y-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-xs font-bold text-muted-foreground",
										children: "General"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 flex flex-wrap gap-2",
										children: GENERAL_CURRICULA.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setGeneral(c),
											className: `rounded-2xl px-4 py-2.5 text-sm font-bold ${general === c ? "gradient-primary text-primary-foreground" : "bg-card/70"}`,
											children: c
										}, c))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-xs font-bold text-muted-foreground",
										children: "Math"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 flex flex-wrap gap-2",
										children: MATH_CURRICULA.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setMath(c),
											className: `rounded-2xl px-4 py-2.5 text-sm font-bold ${math === c ? "gradient-primary text-primary-foreground" : "bg-card/70"}`,
											children: c
										}, c))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 rounded-3xl bg-accent/60 p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
												size: 18,
												className: "text-accent-foreground",
												"aria-hidden": true
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "flex-1 text-xs font-semibold text-accent-foreground",
												children: "Custom school curriculum? Upload a syllabus (PDF or photo)."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "rounded-2xl bg-background/70 px-3 py-2 text-xs font-bold",
												children: "Upload"
											})
										]
									})
								]
							}),
							step === 7 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 grid gap-3 sm:grid-cols-2",
								children: tutors.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setTutor(t.id),
									className: `card-lift rounded-3xl p-4 text-left ${tutor === t.id ? "bg-primary-soft/70" : "bg-card/70"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-flex rounded-2xl bg-card/80 p-2 text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, {
												size: 16,
												"aria-hidden": true
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-2 block text-sm font-bold",
											children: t.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-muted-foreground",
											children: t.blurb
										})
									]
								}, t.id))
							})
						]
					}, step),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setStep((s) => Math.max(0, s - 1)),
							disabled: step === 0,
							className: "inline-flex items-center gap-2 rounded-2xl bg-card/70 px-5 py-3 text-sm font-bold disabled:opacity-40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
								size: 15,
								"aria-hidden": true
							}), " Back"]
						}), last ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/dashboard",
							className: "btn-glow inline-flex items-center gap-2 rounded-2xl gradient-primary px-6 py-3 text-sm font-bold text-primary-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
								size: 15,
								"aria-hidden": true
							}), " Start studying"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setStep((s) => Math.min(STEPS.length - 1, s + 1)),
							className: "btn-glow inline-flex items-center gap-2 rounded-2xl gradient-primary px-6 py-3 text-sm font-bold text-primary-foreground",
							children: ["Continue ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								size: 15,
								"aria-hidden": true
							})]
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { Onboarding as component };
