import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { A as Flower2, L as Cloud, Y as BookOpen, d as Sparkles, g as Pencil, u as Star } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Mochi-65MJnwMr.js
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var DECOS = [
	{
		Icon: Cloud,
		className: "left-[4%] top-[12%] text-accent animate-drift",
		size: 62
	},
	{
		Icon: Cloud,
		className: "right-[7%] top-[26%] text-secondary animate-float-slower",
		size: 48
	},
	{
		Icon: Star,
		className: "left-[18%] top-[38%] text-warning animate-twinkle",
		size: 22
	},
	{
		Icon: Sparkles,
		className: "right-[16%] top-[10%] text-primary animate-twinkle",
		size: 26
	},
	{
		Icon: Flower2,
		className: "left-[8%] bottom-[14%] text-secondary animate-float-slow",
		size: 34
	},
	{
		Icon: BookOpen,
		className: "right-[10%] bottom-[18%] text-primary animate-float-slower",
		size: 30
	},
	{
		Icon: Pencil,
		className: "left-[46%] top-[6%] text-warning animate-float-slow",
		size: 24
	},
	{
		Icon: Star,
		className: "right-[38%] bottom-[8%] text-accent animate-twinkle",
		size: 18
	}
];
/** Lightweight, slowly animated decorative layer. Purely presentational. */
function Decorations({ className, dense = false }) {
	const items = dense ? DECOS : DECOS.slice(0, 5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": true,
		className: cn("pointer-events-none absolute inset-0 overflow-hidden", className),
		children: items.map(({ Icon, className: pos, size }, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			size,
			strokeWidth: 1.5,
			className: cn("absolute opacity-60", pos),
			style: { animationDelay: `${i * .7}s` }
		}, i))
	});
}
/**
* Mochi — StudySync's original bunny mascot. Headphones + backpack.
* Pure SVG, themed with design tokens.
*/
function Mochi({ outfit = "default", className, floating = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 200 220",
		role: "img",
		"aria-label": `Mochi the bunny mascot${outfit === "default" ? "" : ` wearing a ${outfit} outfit`}`,
		className: cn("h-40 w-40", floating && "animate-float-slow", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "mochi-fur",
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: "oklch(0.99 0.005 300)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: "oklch(0.93 0.02 300)"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "mochi-pack",
				x1: "0",
				y1: "0",
				x2: "1",
				y2: "1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: "currentColor",
					stopOpacity: "0.95"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: "currentColor",
					stopOpacity: "0.7"
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "100",
				cy: "204",
				rx: "52",
				ry: "9",
				fill: "currentColor",
				opacity: "0.12"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "42",
					y: "120",
					width: "116",
					height: "62",
					rx: "26",
					fill: "url(#mochi-pack)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "82",
					y: "132",
					width: "36",
					height: "26",
					rx: "10",
					fill: "oklch(1 0 0 / 45%)"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				fill: "url(#mochi-fur)",
				stroke: "oklch(0.29 0.005 285 / 12%)",
				strokeWidth: "2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "74",
					cy: "40",
					rx: "15",
					ry: "38",
					transform: "rotate(-10 74 40)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "126",
					cy: "40",
					rx: "15",
					ry: "38",
					transform: "rotate(10 126 40)"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "text-secondary",
				fill: "currentColor",
				opacity: "0.85",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "74",
					cy: "42",
					rx: "7",
					ry: "26",
					transform: "rotate(-10 74 42)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "126",
					cy: "42",
					rx: "7",
					ry: "26",
					transform: "rotate(10 126 42)"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "100",
				cy: "150",
				rx: "46",
				ry: "42",
				fill: "url(#mochi-fur)",
				stroke: "oklch(0.29 0.005 285 / 10%)",
				strokeWidth: "2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "100",
				cy: "100",
				r: "48",
				fill: "url(#mochi-fur)",
				stroke: "oklch(0.29 0.005 285 / 10%)",
				strokeWidth: "2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "text-secondary",
				fill: "currentColor",
				opacity: "0.9",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "72",
					cy: "112",
					rx: "10",
					ry: "6.5"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "128",
					cy: "112",
					rx: "10",
					ry: "6.5"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				fill: "oklch(0.29 0.005 285)",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
						cx: "84",
						cy: "98",
						rx: "5.2",
						ry: "6.4"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
						cx: "116",
						cy: "98",
						rx: "5.2",
						ry: "6.4"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M96 112 q4 4 8 0",
						stroke: "oklch(0.29 0.005 285)",
						strokeWidth: "2.4",
						fill: "none",
						strokeLinecap: "round"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "100",
				cy: "107",
				rx: "4",
				ry: "3",
				className: "text-primary",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "86",
				cy: "95.5",
				r: "1.7",
				fill: "oklch(1 0 0)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "118",
				cy: "95.5",
				r: "1.7",
				fill: "oklch(1 0 0)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				className: "text-primary",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "7",
				strokeLinecap: "round",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M56 96 q0 -46 44 -46 q44 0 44 46" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "text-primary",
				fill: "currentColor",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "42",
					y: "88",
					width: "22",
					height: "34",
					rx: "11"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "136",
					y: "88",
					width: "22",
					height: "34",
					rx: "11"
				})]
			}),
			outfit === "graduate" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "text-foreground",
				fill: "currentColor",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M60 44 L100 26 L140 44 L100 62 Z" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "86",
						y: "52",
						width: "28",
						height: "9",
						rx: "3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "138",
						cy: "48",
						r: "3.5",
						className: "text-warning",
						fill: "currentColor"
					})
				]
			}),
			outfit === "scientist" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "58",
					y: "126",
					width: "84",
					height: "52",
					rx: "20",
					fill: "oklch(0.99 0.003 285 / 92%)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M74 130 v40",
					stroke: "oklch(0.29 0.005 285 / 22%)",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "128",
					cy: "150",
					r: "7",
					className: "text-accent",
					fill: "currentColor"
				})
			] }),
			outfit === "artist" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "146",
					cy: "150",
					rx: "20",
					ry: "16",
					className: "text-warning",
					fill: "currentColor"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "140",
					cy: "146",
					r: "3.5",
					className: "text-secondary",
					fill: "currentColor"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "151",
					cy: "145",
					r: "3.5",
					className: "text-accent",
					fill: "currentColor"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "147",
					cy: "156",
					r: "3.5",
					className: "text-success",
					fill: "currentColor"
				})
			] }),
			outfit === "programmer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "66",
				y: "138",
				width: "68",
				height: "40",
				rx: "10",
				className: "text-foreground",
				fill: "currentColor",
				opacity: "0.85"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "100",
				y: "164",
				textAnchor: "middle",
				fontSize: "18",
				fill: "oklch(0.9 0.11 150)",
				fontFamily: "monospace",
				children: "</>"
			})] }),
			outfit === "winter" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "62",
				y: "128",
				width: "76",
				height: "20",
				rx: "10",
				className: "text-accent",
				fill: "currentColor"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "60",
				y: "46",
				width: "80",
				height: "26",
				rx: "13",
				className: "text-secondary",
				fill: "currentColor"
			})] }),
			outfit === "spring" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "text-secondary",
				fill: "currentColor",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "140",
						cy: "58",
						r: "7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "152",
						cy: "66",
						r: "7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "140",
						cy: "74",
						r: "7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "128",
						cy: "66",
						r: "7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "140",
						cy: "66",
						r: "5",
						className: "text-warning",
						fill: "currentColor"
					})
				]
			})
		]
	});
}
//#endregion
export { Mochi as n, Decorations as t };
