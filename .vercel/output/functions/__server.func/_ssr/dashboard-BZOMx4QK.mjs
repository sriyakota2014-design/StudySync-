import { r as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { B as Circle, G as CalendarDays, J as Brain, O as GraduationCap, R as Clock, V as CircleCheck, W as ChartLine, Y as BookOpen, a as Trophy, c as Target, tt as ArrowRight } from "../_libs/lucide-react.mjs";
import { n as Mochi } from "./Mochi-65MJnwMr.mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AppShell } from "./AppShell-qKYzsEOU.mjs";
import { a as seasonalChallenge, d as upcomingTests, l as todayClasses, n as assignments, o as student, r as grades, s as subjectTone } from "./mock-data-DvVuRF-9.mjs";
import { t as Confetti } from "./Confetti-BkbKaCAe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-BZOMx4QK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Card({ title, Icon, children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `card-lift rounded-3xl glass p-5 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-xl bg-primary-soft p-2 text-primary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					size: 16,
					"aria-hidden": true
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-sm font-bold",
				children: title
			})]
		}), children]
	});
}
function Dashboard() {
	const [confetti, setConfetti] = (0, import_react.useState)(0);
	const [done, setDone] = (0, import_react.useState)(assignments.filter((a) => a.done).map((a) => a.id));
	const toggle = (id) => {
		setDone((prev) => {
			const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
			if (!prev.includes(id)) setConfetti((c) => c + 1);
			return next;
		});
	};
	const dueToday = assignments.filter((a) => a.dayOffset === 0);
	const upcoming = assignments.filter((a) => a.dayOffset > 0).slice(0, 4);
	const average = Math.round(grades.reduce((s, g) => s + g.percent, 0) / grades.length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: `Good morning, ${student.name}`,
		subtitle: `${student.gradeLevel} · ${student.curriculum}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Confetti, { trigger: confetti }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 lg:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "card-lift flex items-center gap-4 rounded-3xl bg-primary-soft/70 p-5 lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mochi, {
						className: "h-24 w-24 shrink-0 text-primary",
						floating: true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display text-lg font-bold",
							children: [
								"You’re on a ",
								student.streak,
								"-day streak!"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-foreground/70",
							children: "Two assignments left today. Finish them and Mochi earns a sparkle sticker."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/tutor",
							className: "btn-glow mt-3 inline-flex items-center gap-2 rounded-2xl gradient-primary px-4 py-2.5 text-xs font-bold text-primary-foreground",
							children: ["Continue Learning ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								size: 14,
								"aria-hidden": true
							})]
						})
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					title: "Daily goals",
					Icon: Target,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display text-2xl font-bold",
							children: [student.studyMinutesToday, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm font-semibold text-muted-foreground",
								children: [
									" / ",
									student.dailyGoalMinutes,
									" min"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 h-2.5 overflow-hidden rounded-full bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full gradient-primary transition-[width] duration-1000",
								style: { width: `${student.studyMinutesToday / student.dailyGoalMinutes * 100}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-4 space-y-2 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									size: 14,
									className: "text-primary",
									"aria-hidden": true
								}), " Review 10 flashcards"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, {
									size: 14,
									"aria-hidden": true
								}), " One quiz in Science"]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Today's classes",
					Icon: Clock,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2.5",
						children: todayClasses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-16 shrink-0 text-xs font-bold text-muted-foreground",
									children: c.time
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `rounded-xl px-2.5 py-1 text-xs font-bold ${subjectTone[c.subject]}`,
									children: c.subject
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-xs text-muted-foreground",
									children: c.room
								})
							]
						}, c.time))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Homework due today",
					Icon: BookOpen,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2",
						children: dueToday.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => toggle(a.id),
							className: "flex w-full items-center gap-3 rounded-2xl bg-card/70 p-3 text-left transition-colors hover:bg-primary-soft/50",
							children: [done.includes(a.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
								size: 18,
								className: "text-primary",
								"aria-hidden": true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, {
								size: 18,
								className: "text-muted-foreground",
								"aria-hidden": true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `block text-sm font-semibold ${done.includes(a.id) ? "text-muted-foreground line-through" : ""}`,
									children: a.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-muted-foreground",
									children: [
										a.subject,
										" · ",
										a.due
									]
								})]
							})]
						}) }, a.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Upcoming homework",
					Icon: CalendarDays,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2",
						children: upcoming.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-2 rounded-2xl bg-card/70 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-semibold",
								children: a.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: a.subject
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 rounded-xl bg-muted px-2 py-1 text-[11px] font-bold text-muted-foreground",
								children: a.due
							})]
						}, a.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Upcoming tests",
					Icon: GraduationCap,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3",
						children: upcomingTests.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl bg-card/70 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `rounded-xl px-2.5 py-1 text-xs font-bold ${subjectTone[t.subject]}`,
										children: t.subject
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-muted-foreground",
										children: t.date
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs text-muted-foreground",
									children: t.topics.join(" · ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 h-2 overflow-hidden rounded-full bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-primary transition-[width] duration-1000",
										style: { width: `${t.readiness}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-[11px] text-muted-foreground",
									children: [t.readiness, "% ready"]
								})
							]
						}, t.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					title: "Grade summary",
					Icon: ChartLine,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display text-3xl font-bold",
							children: [average, "%"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Overall average across 6 classes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-2",
							children: grades.slice(0, 4).map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between text-xs font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-muted-foreground",
									children: g.subject
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [g.letter, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: g.trend >= 0 ? "text-primary" : "text-destructive",
										children: [g.trend >= 0 ? "+" : "", g.trend]
									})]
								})]
							}, g.subject))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/profile",
							className: "mt-3 inline-flex text-xs font-bold text-primary",
							children: "View grade tracker"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					title: "AI Tutor",
					Icon: Brain,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"Your tutor is ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-foreground",
								children: student.tutor
							}),
							". Ask about tonight’s worksheet or upload a photo of a problem."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/tutor",
						className: "btn-glow mt-4 inline-flex items-center gap-2 rounded-2xl gradient-primary px-4 py-2.5 text-xs font-bold text-primary-foreground",
						children: ["Open AI Tutor ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							size: 14,
							"aria-hidden": true
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-lift rounded-3xl bg-warning/50 p-5 lg:col-span-3",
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3",
							children: seasonalChallenge.tasks.slice(0, 3).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-background/70 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold",
									children: t.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-[11px] text-muted-foreground",
									children: [
										t.current,
										" / ",
										t.target
									]
								})]
							}, t.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/profile",
							className: "mt-4 inline-flex text-xs font-bold text-warning-foreground",
							children: "View challenge & rewards"
						})
					]
				})
			]
		})]
	});
}
//#endregion
export { Dashboard as component };
