import { r as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { B as Circle, H as CircleAlert, M as Flag, V as CircleCheck, Z as Bell } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-qKYzsEOU.mjs";
import { n as assignments, s as subjectTone } from "./mock-data-DvVuRF-9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/calendar-ScPySJDb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DAYS = [
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat",
	"Sun"
];
var priorityTone = {
	High: "bg-destructive/15 text-destructive",
	Medium: "bg-warning text-warning-foreground",
	Low: "bg-success text-success-foreground"
};
function CalendarPage() {
	const [view, setView] = (0, import_react.useState)("week");
	const [done, setDone] = (0, import_react.useState)(assignments.filter((a) => a.done).map((a) => a.id));
	const toggle = (id) => setDone((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Homework Calendar",
		subtitle: "Color-coded by subject, sorted by what matters first",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "inline-flex rounded-2xl bg-muted p-1",
					children: ["week", "month"].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setView(v),
						className: `rounded-xl px-4 py-2 text-xs font-bold capitalize transition-colors ${view === v ? "bg-card text-primary shadow-soft" : "text-muted-foreground"}`,
						children: [v, " view"]
					}, v))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-2 rounded-2xl bg-accent/60 px-3 py-2 text-xs font-bold text-accent-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
						size: 14,
						"aria-hidden": true
					}), " Reminders on"]
				})]
			}),
			view === "week" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: DAYS.map((day, i) => {
					const items = assignments.filter((a) => a.dayOffset === i);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "card-lift rounded-3xl glass p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-sm font-bold",
								children: day
							}), i === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-lg bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary",
								children: "Today"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 space-y-2",
							children: [items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "text-xs text-muted-foreground",
								children: "Nothing due"
							}), items.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => toggle(a.id),
								className: "w-full rounded-2xl bg-card/70 p-3 text-left transition-colors hover:bg-primary-soft/40",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [done.includes(a.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
										size: 15,
										className: "text-primary",
										"aria-hidden": true
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, {
										size: 15,
										className: "text-muted-foreground",
										"aria-hidden": true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs font-semibold ${done.includes(a.id) ? "line-through text-muted-foreground" : ""}`,
										children: a.title
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-2 flex flex-wrap items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `rounded-lg px-2 py-0.5 text-[10px] font-bold ${subjectTone[a.subject]}`,
										children: a.subject
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-bold ${priorityTone[a.priority]}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
												size: 10,
												"aria-hidden": true
											}),
											" ",
											a.priority
										]
									})]
								})]
							}) }, a.id))]
						})]
					}, day);
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl glass p-4 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-muted-foreground",
					children: DAYS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: d }, d))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid grid-cols-7 gap-1.5",
					children: Array.from({ length: 35 }, (_, i) => {
						const day = i - 2;
						const items = assignments.filter((a) => a.dayOffset === day);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `min-h-20 rounded-2xl p-1.5 text-left ${day === 0 ? "bg-primary-soft/60" : "bg-card/60"} ${day < 1 && day !== 0 ? "opacity-45" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-bold text-muted-foreground",
								children: day > 0 ? day + 2 : ""
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 space-y-1",
								children: items.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `block truncate rounded-lg px-1.5 py-0.5 text-[9px] font-bold ${subjectTone[a.subject]}`,
									children: a.subject
								}, a.id))
							})]
						}, i);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex items-start gap-3 rounded-3xl bg-warning/45 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
					size: 18,
					className: "mt-0.5 shrink-0 text-warning-foreground",
					"aria-hidden": true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold text-warning-foreground",
					children: "Two high-priority assignments are due within 24 hours. Mochi will nudge you at 6 PM."
				})]
			})
		]
	});
}
//#endregion
export { CalendarPage as component };
