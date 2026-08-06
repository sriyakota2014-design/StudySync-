import { r as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Confetti-BkbKaCAe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var COLORS = [
	"bg-primary",
	"bg-secondary",
	"bg-accent",
	"bg-success",
	"bg-warning"
];
/** Lightweight confetti burst for goals & achievements. */
function Confetti({ trigger }) {
	const [pieces, setPieces] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (!trigger) return;
		setPieces(Array.from({ length: 40 }, (_, i) => i));
		const t = setTimeout(() => setPieces([]), 2600);
		return () => clearTimeout(t);
	}, [trigger]);
	if (!pieces.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": true,
		className: "pointer-events-none fixed inset-0 z-50 overflow-hidden",
		children: pieces.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `absolute top-0 h-2.5 w-2.5 rounded-sm animate-confetti ${COLORS[i % COLORS.length]}`,
			style: {
				left: `${i * 37 % 100}%`,
				animationDelay: `${i % 10 * .12}s`
			}
		}, i))
	});
}
//#endregion
export { Confetti as t };
