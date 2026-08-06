import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { D as House, G as CalendarDays, Y as BookOpen, d as Sparkles, n as User } from "../_libs/lucide-react.mjs";
import { n as Mochi, t as Decorations } from "./Mochi-65MJnwMr.mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AppShell-qKYzsEOU.js
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		to: "/dashboard",
		label: "Home",
		Icon: House
	},
	{
		to: "/calendar",
		label: "Calendar",
		Icon: CalendarDays
	},
	{
		to: "/learn",
		label: "Learn",
		Icon: BookOpen
	},
	{
		to: "/tutor",
		label: "AI Tutor",
		Icon: Sparkles
	},
	{
		to: "/profile",
		label: "Profile",
		Icon: User
	}
];
function AppShell({ title, subtitle, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Decorations, { className: "opacity-40" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "fixed left-0 top-0 z-20 hidden h-screen w-64 flex-col border-r border-border/60 bg-sidebar/80 backdrop-blur-xl px-4 py-6 lg:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "flex items-center gap-2 px-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-2xl gradient-primary p-2 text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 18 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-lg font-bold",
							children: "StudySync"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "mt-8 flex flex-col gap-1",
						children: NAV.map(({ to, label, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to,
							className: "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
							activeProps: { className: "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold bg-sidebar-accent text-sidebar-accent-foreground" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								size: 18,
								"aria-hidden": true
							}), label]
						}, to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-auto rounded-3xl bg-primary-soft/60 p-4 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mochi, {
							className: "mx-auto h-24 w-24 text-primary",
							floating: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs font-semibold text-primary",
							children: "“You’re 42 minutes from today’s goal!”"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative pb-28 lg:pb-12 lg:pl-64",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
					className: "sticky top-0 z-10 border-b border-border/50 bg-background/70 px-5 py-4 backdrop-blur-xl sm:px-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-xl font-bold sm:text-2xl",
							children: title
						}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: subtitle
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "lg:hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "StudySync home"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex rounded-2xl gradient-primary p-2 text-primary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
									size: 18,
									"aria-hidden": true
								})
							})]
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "animate-rise px-5 py-6 sm:px-8",
					children
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed bottom-0 left-0 right-0 z-30 border-t border-border/60 bg-card/85 backdrop-blur-xl lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mx-auto flex max-w-md items-stretch justify-between px-3 py-2",
					children: NAV.map(({ to, label, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to,
							className: "flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-semibold text-muted-foreground transition-colors",
							activeProps: { className: "flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-semibold text-primary bg-primary-soft/50" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								size: 20,
								"aria-hidden": true
							}), label]
						})
					}, to))
				})
			})
		]
	});
}
//#endregion
export { AppShell as t };
