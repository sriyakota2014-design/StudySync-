import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { G as CalendarDays, N as FileText, Q as BellRing, R as Clock, V as CircleCheck, d as Sparkles, o as TrendingUp, p as ShieldCheck, x as Lock, z as ClipboardList } from "../_libs/lucide-react.mjs";
import { n as Mochi, t as Decorations } from "./Mochi-65MJnwMr.mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as grades, s as subjectTone } from "./mock-data-DvVuRF-9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/parents-ZAKqwn4s.js
var import_jsx_runtime = require_jsx_runtime();
var VIEWS = [
	{
		Icon: CircleCheck,
		label: "Homework completion",
		value: "86% this week"
	},
	{
		Icon: TrendingUp,
		label: "Current grades",
		value: "3.5 GPA · trending up"
	},
	{
		Icon: ClipboardList,
		label: "Upcoming homework",
		value: "6 assignments"
	},
	{
		Icon: CalendarDays,
		label: "Upcoming tests",
		value: "3 in the next 2 weeks"
	},
	{
		Icon: Clock,
		label: "Study time",
		value: "4h 20m this week"
	},
	{
		Icon: FileText,
		label: "Weekly reports",
		value: "Sent Sunday evenings"
	}
];
var ALERTS = [
	"Missing assignments",
	"Upcoming tests",
	"Overdue homework",
	"Grade improvements",
	"Any grade of B- or lower",
	"Completed study goals"
];
function ParentsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 h-96 gradient-hero opacity-60",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Decorations, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative z-10 mx-auto flex max-w-5xl items-center justify-between px-5 py-5 sm:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-2xl gradient-primary p-2 text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
							size: 16,
							"aria-hidden": true
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-base font-bold",
						children: "StudySync"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/login",
					className: "btn-glow rounded-2xl bg-card/70 px-4 py-2 text-sm font-bold backdrop-blur",
					children: "Log In"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative z-10 mx-auto max-w-5xl px-5 pb-20 sm:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "flex flex-col items-center gap-6 py-8 text-center sm:py-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mochi, {
								outfit: "graduate",
								className: "h-32 w-32 text-primary",
								floating: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl font-extrabold sm:text-5xl",
								children: "Parent Portal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-2xl text-muted-foreground",
								children: "Securely connect to your student’s account to follow their progress — homework, grades, tests, and study time — with weekly summaries in your inbox."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/login",
								className: "btn-glow inline-flex items-center gap-2 rounded-2xl gradient-primary px-6 py-3.5 text-sm font-bold text-primary-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
									size: 16,
									"aria-hidden": true
								}), " Connect to a student"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: VIEWS.map(({ Icon, label, value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card-lift rounded-3xl glass p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex rounded-2xl bg-primary-soft p-2.5 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										size: 18,
										"aria-hidden": true
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 font-display text-sm font-bold",
									children: label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: value
								})
							]
						}, label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-6 grid gap-4 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl glass p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-xl bg-warning p-2 text-warning-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, {
										size: 16,
										"aria-hidden": true
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-sm font-bold",
									children: "Notification options"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 grid gap-2 sm:grid-cols-2",
								children: ALERTS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2 rounded-2xl bg-card/70 p-3 text-xs font-semibold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
											size: 14,
											className: "text-primary",
											"aria-hidden": true
										}),
										" ",
										a
									]
								}, a))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl glass p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-xl bg-primary-soft p-2 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
										size: 16,
										"aria-hidden": true
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-sm font-bold",
									children: "This week’s grades"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 space-y-2",
								children: grades.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2 rounded-2xl bg-card/70 p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `rounded-lg px-2 py-0.5 text-[10px] font-bold ${subjectTone[g.subject]}`,
											children: g.subject
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto text-sm font-bold",
											children: g.letter
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "w-10 text-right text-xs text-muted-foreground",
											children: [g.percent, "%"]
										})
									]
								}, g.subject))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-6 flex items-start gap-3 rounded-3xl bg-accent/60 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							size: 20,
							className: "mt-0.5 shrink-0 text-accent-foreground",
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-accent-foreground",
							children: "Privacy first: parents cannot view private AI conversations or personal notes unless the student chooses to share them."
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { ParentsPage as component };
