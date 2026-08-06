import { r as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { T as KeyRound, b as Mail, d as Sparkles, tt as ArrowRight, x as Lock } from "../_libs/lucide-react.mjs";
import { n as Mochi, t as Decorations } from "./Mochi-65MJnwMr.mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-Bdu0YGwm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const [mode, setMode] = (0, import_react.useState)("login");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0 gradient-hero opacity-60",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Decorations, { dense: true }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 w-full max-w-md animate-rise rounded-4xl glass p-7 sm:p-9",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "flex items-center justify-center gap-2",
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
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mochi, {
						className: "mx-auto mt-4 h-28 w-28 text-primary",
						floating: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 text-center font-display text-2xl font-bold",
						children: mode === "login" ? "Welcome back" : "Reset your password"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-center text-sm text-muted-foreground",
						children: mode === "login" ? "Your homework, tests, and streak are waiting." : "We'll email you a secure link to choose a new password."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-6 space-y-3",
						onSubmit: (e) => e.preventDefault(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "email",
								className: "mb-1.5 block text-xs font-bold",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-2xl border border-border/70 bg-card/80 px-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									size: 15,
									className: "text-muted-foreground",
									"aria-hidden": true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "email",
									type: "email",
									required: true,
									maxLength: 255,
									placeholder: "you@school.edu",
									className: "w-full bg-transparent py-3 text-sm outline-none"
								})]
							})] }),
							mode === "login" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "password",
								className: "mb-1.5 block text-xs font-bold",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-2xl border border-border/70 bg-card/80 px-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									size: 15,
									className: "text-muted-foreground",
									"aria-hidden": true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "password",
									type: "password",
									required: true,
									maxLength: 72,
									placeholder: "••••••••",
									className: "w-full bg-transparent py-3 text-sm outline-none"
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "btn-glow mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl gradient-primary px-5 py-3.5 text-sm font-bold text-primary-foreground",
								children: [
									mode === "login" ? "Log In" : "Send reset link",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										size: 15,
										"aria-hidden": true
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setMode(mode === "login" ? "reset" : "login"),
						className: "mt-4 inline-flex w-full items-center justify-center gap-2 text-xs font-bold text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
							size: 13,
							"aria-hidden": true
						}), mode === "login" ? "Forgot your password?" : "Back to log in"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 text-center text-xs text-muted-foreground",
						children: [
							"New here?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/onboarding",
								className: "font-bold text-primary",
								children: "Create an account"
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
export { LoginPage as component };
