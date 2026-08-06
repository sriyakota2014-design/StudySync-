import { r as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { F as Drama, I as CodeXml, J as Brain, P as Earth, S as ListChecks, X as BookMarked, _ as Palette, et as Atom, q as Calculator, w as Layers, y as Mic } from "../_libs/lucide-react.mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AppShell } from "./AppShell-qKYzsEOU.mjs";
import { i as learnSubjects } from "./mock-data-DvVuRF-9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/learn-D35Hog2e.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ICONS = {
	Math: Calculator,
	Science: Atom,
	Spanish: Earth,
	"Computer Science": CodeXml,
	"English Language Arts": BookMarked,
	History: Earth,
	Art: Palette,
	"Public Speaking": Mic,
	Drama
};
function LearnPage() {
	const [selected, setSelected] = (0, import_react.useState)("Math");
	const active = learnSubjects.find((s) => s.subject === selected);
	const Icon = ICONS[selected];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Learn",
		subtitle: "Pick a subject to open lessons, flashcards, and quizzes",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 lg:grid-cols-[1fr_360px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
				children: learnSubjects.map((s) => {
					const SIcon = ICONS[s.subject];
					const isActive = s.subject === selected;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setSelected(s.subject),
						className: `card-lift rounded-3xl p-5 text-left ${isActive ? "bg-primary-soft/70 shadow-lift" : "glass"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex rounded-2xl bg-card/80 p-3 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SIcon, {
									size: 20,
									"aria-hidden": true
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 font-display text-base font-bold",
								children: s.subject
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: s.blurb
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 h-2 overflow-hidden rounded-full bg-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full gradient-primary transition-[width] duration-1000",
									style: { width: `${s.mastery}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1.5 text-[11px] font-semibold text-muted-foreground",
								children: [
									s.lessons,
									" lessons · ",
									s.mastery,
									"% mastery"
								]
							})
						]
					}, s.subject);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl glass p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-xl bg-primary-soft p-2 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									size: 16,
									"aria-hidden": true
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-base font-bold",
								children: active.subject
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: active.blurb
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-2",
							children: [
								{
									label: "Lessons",
									detail: `${active.lessons} guided lessons`,
									Icon: BookMarked
								},
								{
									label: "Practice questions",
									detail: "Adaptive difficulty",
									Icon: ListChecks
								},
								{
									label: "Concept explanations",
									detail: "Plain-language breakdowns",
									Icon: Brain
								},
								{
									label: "Flashcards",
									detail: "AI-generated from your notes",
									Icon: Layers
								},
								{
									label: "Quizzes",
									detail: "MC, T/F, fill-in, short answer",
									Icon: ListChecks
								}
							].map(({ label, detail, Icon: RowIcon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-3 rounded-2xl bg-card/70 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-xl bg-accent/70 p-2 text-accent-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowIcon, {
										size: 15,
										"aria-hidden": true
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-semibold",
									children: label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-muted-foreground",
									children: detail
								})] })]
							}, label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/tutor",
							className: "btn-glow mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl gradient-primary px-4 py-3 text-xs font-bold text-primary-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, {
									size: 14,
									"aria-hidden": true
								}),
								" Study ",
								active.subject,
								" with your tutor"
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-success/50 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold text-success-foreground",
							children: "Sample flashcard"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 rounded-2xl bg-background/70 p-4 text-sm font-semibold",
							children: "What does the slope of a line describe?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-[11px] font-semibold text-success-foreground/80",
							children: "Tap in a set to flip · 42 cards ready"
						})
					]
				})]
			})]
		})
	});
}
//#endregion
export { LearnPage as component };
