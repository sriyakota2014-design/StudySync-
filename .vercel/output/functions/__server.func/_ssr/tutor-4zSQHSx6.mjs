import { r as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { C as Lightbulb, E as ImagePlus, N as FileText, d as Sparkles, h as Send, i as Type } from "../_libs/lucide-react.mjs";
import { n as Mochi } from "./Mochi-65MJnwMr.mjs";
import { t as AppShell } from "./AppShell-qKYzsEOU.mjs";
import { o as student, u as tutors } from "./mock-data-DvVuRF-9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tutor-4zSQHSx6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SEED = [
	{
		from: "mochi",
		text: "Hi Ava! Let's look at problem 4 together. What do you already know about slope?"
	},
	{
		from: "me",
		text: "It's rise over run I think?"
	},
	{
		from: "mochi",
		text: "Exactly right — nice work. So if the line goes up 3 and right 1, what would rise over run give you? Try it before I say anything."
	}
];
function TutorPage() {
	const [tutor, setTutor] = (0, import_react.useState)(student.tutor);
	const [messages, setMessages] = (0, import_react.useState)(SEED);
	const [draft, setDraft] = (0, import_react.useState)("");
	const send = (e) => {
		e.preventDefault();
		const text = draft.trim();
		if (!text) return;
		setMessages((m) => [
			...m,
			{
				from: "me",
				text
			},
			{
				from: "mochi",
				text: "Good question. Before I explain, what's your first instinct for the next step? I'll give you a hint if you get stuck."
			}
		]);
		setDraft("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "AI Tutor",
		subtitle: "Hints first, answers last — so the learning sticks",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 lg:grid-cols-[1fr_320px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex min-h-[520px] flex-col rounded-3xl glass p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 border-b border-border/60 pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mochi, { className: "h-14 w-14 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display text-sm font-bold",
							children: ["Mochi · ", tutor]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Teaches step by step, never spoils the answer"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex-1 space-y-3 overflow-y-auto py-4",
						children: messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: m.from === "me" ? "flex justify-end" : "flex justify-start",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `max-w-[80%] rounded-3xl px-4 py-3 text-sm leading-relaxed ${m.from === "me" ? "gradient-primary text-primary-foreground" : "bg-card/80 text-foreground"}`,
								children: m.text
							})
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2 pb-3",
						children: [
							{
								label: "Upload photo",
								Icon: ImagePlus
							},
							{
								label: "Upload PDF",
								Icon: FileText
							},
							{
								label: "Paste text",
								Icon: Type
							},
							{
								label: "Give me a hint",
								Icon: Lightbulb
							}
						].map(({ label, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn-glow inline-flex items-center gap-2 rounded-2xl bg-card/80 px-3 py-2 text-xs font-bold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									size: 14,
									"aria-hidden": true
								}),
								" ",
								label
							]
						}, label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: send,
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "tutor-input",
								className: "sr-only",
								children: "Ask your tutor"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "tutor-input",
								value: draft,
								onChange: (e) => setDraft(e.target.value),
								maxLength: 500,
								placeholder: "Ask about a problem, concept, or assignment…",
								className: "flex-1 rounded-2xl border border-border/70 bg-card/80 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "btn-glow inline-flex items-center gap-2 rounded-2xl gradient-primary px-4 py-3 text-xs font-bold text-primary-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
									size: 14,
									"aria-hidden": true
								}), " Send"]
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl glass p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-xl bg-primary-soft p-2 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
								size: 16,
								"aria-hidden": true
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-sm font-bold",
							children: "Choose your tutor"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2",
						children: tutors.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTutor(t.name),
							className: `w-full rounded-2xl p-3 text-left transition-colors ${tutor === t.name ? "bg-primary-soft/70" : "bg-card/70 hover:bg-primary-soft/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-bold",
								children: t.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-muted-foreground",
								children: t.blurb
							})]
						}) }, t.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-accent/60 p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-bold text-accent-foreground",
						children: "How Mochi teaches"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3 space-y-2 text-xs font-semibold text-accent-foreground/85",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Explains the concept before the steps" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Gives hints and asks guiding questions" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Waits for your attempt before revealing answers" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ends with a quick check-for-understanding" })
						]
					})]
				})]
			})]
		})
	});
}
//#endregion
export { TutorPage as component };
