import { r as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { $ as Award, W as ChartLine, _ as Palette, a as Trophy, d as Sparkles, f as Shield, j as Flame, k as Gift, l as Sun, m as Settings, s as Timer, v as Moon } from "../_libs/lucide-react.mjs";
import { n as Mochi } from "./Mochi-65MJnwMr.mjs";
import { t as AppShell } from "./AppShell-qKYzsEOU.mjs";
import { a as seasonalChallenge, c as themePacks, o as student, r as grades, s as subjectTone, t as achievements } from "./mock-data-DvVuRF-9.mjs";
import { t as Confetti } from "./Confetti-BkbKaCAe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-BM6rbk67.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var OUTFITS = [
	{
		id: "default",
		label: "Classic"
	},
	{
		id: "scientist",
		label: "Scientist"
	},
	{
		id: "artist",
		label: "Artist"
	},
	{
		id: "programmer",
		label: "Programmer"
	},
	{
		id: "graduate",
		label: "Graduation"
	},
	{
		id: "winter",
		label: "Winter"
	},
	{
		id: "spring",
		label: "Spring"
	}
];
function ProfilePage() {
	const [outfit, setOutfit] = (0, import_react.useState)("default");
	const [theme, setTheme] = (0, import_react.useState)("pastel");
	const [mode, setMode] = (0, import_react.useState)("system");
	const [confetti, setConfetti] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: `${student.name}'s Profile`,
		subtitle: `${student.gradeLevel} · ${student.xp.toLocaleString()} XP`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Confetti, { trigger: confetti }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 lg:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-lift rounded-3xl bg-primary-soft/70 p-5 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mochi, {
							outfit,
							className: "mx-auto h-36 w-36 text-primary",
							floating: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-base font-bold",
							children: "Mochi"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-foreground/70",
							children: "Your study buddy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 flex flex-wrap justify-center gap-2",
							children: OUTFITS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setOutfit(o.id),
								className: `rounded-2xl px-3 py-1.5 text-[11px] font-bold transition-colors ${outfit === o.id ? "bg-card text-primary shadow-soft" : "bg-background/60 text-muted-foreground"}`,
								children: o.label
							}, o.id))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-lift rounded-3xl glass p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-xl bg-primary-soft p-2 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartLine, {
									size: 16,
									"aria-hidden": true
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-sm font-bold",
								children: "Grade tracker"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2",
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
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `w-8 text-right text-xs font-bold ${g.trend >= 0 ? "text-primary" : "text-destructive"}`,
										children: [g.trend >= 0 ? "+" : "", g.trend]
									})
								]
							}, g.subject))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-[11px] text-muted-foreground",
							children: "Goal: keep every class at B+ or better."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-lift space-y-3 rounded-3xl glass p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-1 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-xl bg-primary-soft p-2 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, {
									size: 16,
									"aria-hidden": true
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-sm font-bold",
								children: "Progress"
							})]
						}),
						[
							{
								label: "Homework completion",
								value: 86
							},
							{
								label: "Study time goal",
								value: 70
							},
							{
								label: "Quiz performance",
								value: 78
							},
							{
								label: "Flashcard mastery",
								value: 64
							}
						].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: p.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [p.value, "%"] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1.5 h-2 overflow-hidden rounded-full bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full gradient-primary transition-[width] duration-1000",
								style: { width: `${p.value}%` }
							})
						})] }, p.label)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex items-center gap-2 rounded-2xl bg-success/60 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, {
								size: 16,
								className: "text-success-foreground",
								"aria-hidden": true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-bold text-success-foreground",
								children: [student.streak, "-day study streak"]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-lift rounded-3xl bg-warning/45 p-5 lg:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-xl bg-background/70 p-2 text-warning-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
										size: 16,
										"aria-hidden": true
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-sm font-bold text-warning-foreground",
									children: [
										seasonalChallenge.season,
										": ",
										seasonalChallenge.title
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-warning-foreground/80",
								children: seasonalChallenge.endsIn
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 h-2.5 overflow-hidden rounded-full bg-background/60",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full gradient-primary transition-[width] duration-1000",
								style: { width: `${seasonalChallenge.progress}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 grid gap-2 sm:grid-cols-2",
							children: seasonalChallenge.tasks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-2xl bg-background/70 p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold",
										children: t.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 h-1.5 overflow-hidden rounded-full bg-muted",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full rounded-full bg-primary",
											style: { width: `${t.current / t.target * 100}%` }
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-[11px] text-muted-foreground",
										children: [
											t.current,
											" / ",
											t.target
										]
									})
								]
							}, t.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "mt-5 flex items-center gap-2 font-display text-xs font-bold text-warning-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, {
								size: 14,
								"aria-hidden": true
							}), " Season rewards"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 grid gap-2 sm:grid-cols-2",
							children: seasonalChallenge.rewards.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-2xl bg-background/70 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold",
									children: r.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted-foreground",
									children: r.detail
								})]
							}, r.name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setConfetti((c) => c + 1),
							className: "btn-glow mt-5 inline-flex items-center gap-2 rounded-2xl gradient-primary px-4 py-3 text-xs font-bold text-primary-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
								size: 14,
								"aria-hidden": true
							}), " Claim today’s task reward"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-lift rounded-3xl glass p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-xl bg-primary-soft p-2 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
								size: 16,
								"aria-hidden": true
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-sm font-bold",
							children: "Achievements"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "grid grid-cols-2 gap-2",
						children: achievements.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl bg-card/70 p-3 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex rounded-2xl bg-secondary p-2 text-secondary-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
										size: 16,
										"aria-hidden": true
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs font-bold",
									children: a.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-muted-foreground",
									children: a.detail
								})
							]
						}, a.name))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-lift rounded-3xl glass p-5 lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-xl bg-primary-soft p-2 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, {
								size: 16,
								"aria-hidden": true
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-sm font-bold",
							children: "Theme packs"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 sm:grid-cols-3",
						children: themePacks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTheme(t.id),
							className: `rounded-3xl p-4 text-left transition-colors ${theme === t.id ? "bg-primary-soft/70 shadow-soft" : "bg-card/70"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex gap-1.5",
									children: t.swatches.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-6 w-6 rounded-full ${s}` }, i))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-3 block text-sm font-bold",
									children: t.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-muted-foreground",
									children: "Accents, background, illustrations, stickers"
								})
							]
						}, t.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-lift space-y-4 rounded-3xl glass p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-xl bg-primary-soft p-2 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {
									size: 16,
									"aria-hidden": true
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-sm font-bold",
								children: "Preferences"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex rounded-2xl bg-muted p-1",
							children: [
								{
									id: "light",
									Icon: Sun
								},
								{
									id: "dark",
									Icon: Moon
								},
								{
									id: "system",
									Icon: Settings
								}
							].map(({ id, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setMode(id),
								className: `inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-bold capitalize ${mode === id ? "bg-card text-primary shadow-soft" : "text-muted-foreground"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										size: 13,
										"aria-hidden": true
									}),
									" ",
									id
								]
							}, id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-card/70 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold",
								children: "Curriculum"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-muted-foreground",
								children: student.curriculum
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-2xl bg-accent/60 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, {
								size: 15,
								className: "mt-0.5 shrink-0 text-accent-foreground",
								"aria-hidden": true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold text-accent-foreground",
								children: "Your AI conversations and personal notes stay private unless you share them."
							})]
						})
					]
				})
			]
		})]
	});
}
//#endregion
export { ProfilePage as component };
