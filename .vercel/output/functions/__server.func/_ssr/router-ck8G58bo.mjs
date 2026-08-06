import { r as require_jsx_runtime, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { _ as Link, f as createRouter, g as createRootRouteWithContext, h as createFileRoute, l as Scripts, m as lazyRouteComponent, p as Outlet, u as HeadContent, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-ck8G58bo.js
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BbfN5FqB.css";
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$9 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "StudySync — Learn Smarter. Stress Less." },
			{
				name: "description",
				content: "A cozy study app for students: homework, tests, AI tutors, grades, flashcards, and study streaks."
			},
			{
				property: "og:title",
				content: "StudySync — Learn Smarter. Stress Less."
			},
			{
				property: "og:description",
				content: "A cozy study app for students: homework, tests, AI tutors, grades, flashcards, and study streaks."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$9.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$8 = () => import("./routes-xW0yJTSj.mjs");
var Route$8 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "StudySync — Learn Smarter. Stress Less." },
		{
			name: "description",
			content: "Organize homework, prepare for tests, chat with AI tutors, track grades, and build better study habits — all in one beautiful app for students."
		},
		{
			property: "og:title",
			content: "StudySync — Learn Smarter. Stress Less."
		},
		{
			property: "og:description",
			content: "Homework, tests, AI tutors, grades, and study streaks in one cozy, student-friendly study app."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./calendar-ScPySJDb.mjs");
var Route$7 = createFileRoute("/calendar")({
	head: () => ({ meta: [
		{ title: "Homework Calendar — StudySync" },
		{
			name: "description",
			content: "Weekly and monthly homework views with color-coded subjects, priorities, due dates, and reminders."
		},
		{
			property: "og:title",
			content: "Homework Calendar — StudySync"
		},
		{
			property: "og:description",
			content: "See every assignment by week or month, color-coded by subject."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./dashboard-BZOMx4QK.mjs");
var Route$6 = createFileRoute("/dashboard")({
	head: () => ({ meta: [
		{ title: "Dashboard — StudySync" },
		{
			name: "description",
			content: "Today's classes, homework, tests, grades, and study streak in one calm dashboard."
		},
		{
			property: "og:title",
			content: "Dashboard — StudySync"
		},
		{
			property: "og:description",
			content: "Your homework, tests, grades, and streak at a glance."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./learn-D35Hog2e.mjs");
var Route$5 = createFileRoute("/learn")({
	head: () => ({ meta: [
		{ title: "Learn — StudySync" },
		{
			name: "description",
			content: "Lessons, practice questions, flashcards, and quizzes for math, science, Spanish, CS, ELA, history, art, speaking, and drama."
		},
		{
			property: "og:title",
			content: "Learn — StudySync"
		},
		{
			property: "og:description",
			content: "Subject hubs with lessons, flashcards, quizzes, and an AI tutor."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./login-Bdu0YGwm.mjs");
var Route$4 = createFileRoute("/login")({
	head: () => ({ meta: [
		{ title: "Log in to StudySync" },
		{
			name: "description",
			content: "Sign in to StudySync to see today's homework, upcoming tests, grades, and your study streak."
		},
		{
			property: "og:title",
			content: "Log in to StudySync"
		},
		{
			property: "og:description",
			content: "Secure student sign-in for StudySync."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./onboarding-CQGTY5RX.mjs");
var Route$3 = createFileRoute("/onboarding")({
	head: () => ({ meta: [
		{ title: "Set up your StudySync account" },
		{
			name: "description",
			content: "Pick your appearance, theme color, notifications, class schedule, grade level, curriculum, and AI tutor in a few gentle steps."
		},
		{
			property: "og:title",
			content: "Set up your StudySync account"
		},
		{
			property: "og:description",
			content: "A guided first-time setup for new StudySync students."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./parents-ZAKqwn4s.mjs");
var Route$2 = createFileRoute("/parents")({
	head: () => ({ meta: [
		{ title: "Parent Portal — StudySync" },
		{
			name: "description",
			content: "Parents securely connect to a student account to see homework completion, grades, upcoming tests, study time, and weekly reports."
		},
		{
			property: "og:title",
			content: "Parent Portal — StudySync"
		},
		{
			property: "og:description",
			content: "Progress visibility for families — private AI chats and notes stay private."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./profile-BM6rbk67.mjs");
var Route$1 = createFileRoute("/profile")({
	head: () => ({ meta: [
		{ title: "Profile & Progress — StudySync" },
		{
			name: "description",
			content: "Grades, study time, streaks, achievements, theme packs, Mochi outfits, and the seasonal challenge."
		},
		{
			property: "og:title",
			content: "Profile & Progress — StudySync"
		},
		{
			property: "og:description",
			content: "Track grades, progress, achievements, and seasonal rewards."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./tutor-4zSQHSx6.mjs");
var Route = createFileRoute("/tutor")({
	head: () => ({ meta: [
		{ title: "AI Tutor — StudySync" },
		{
			name: "description",
			content: "Upload photos, PDFs, or text and get step-by-step hints from an AI tutor that teaches instead of handing over answers."
		},
		{
			property: "og:title",
			content: "AI Tutor — StudySync"
		},
		{
			property: "og:description",
			content: "Hints, step-by-step teaching, and six tutor personalities."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$8.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$9
	}),
	CalendarRoute: Route$7.update({
		id: "/calendar",
		path: "/calendar",
		getParentRoute: () => Route$9
	}),
	DashboardRoute: Route$6.update({
		id: "/dashboard",
		path: "/dashboard",
		getParentRoute: () => Route$9
	}),
	LearnRoute: Route$5.update({
		id: "/learn",
		path: "/learn",
		getParentRoute: () => Route$9
	}),
	LoginRoute: Route$4.update({
		id: "/login",
		path: "/login",
		getParentRoute: () => Route$9
	}),
	OnboardingRoute: Route$3.update({
		id: "/onboarding",
		path: "/onboarding",
		getParentRoute: () => Route$9
	}),
	ParentsRoute: Route$2.update({
		id: "/parents",
		path: "/parents",
		getParentRoute: () => Route$9
	}),
	ProfileRoute: Route$1.update({
		id: "/profile",
		path: "/profile",
		getParentRoute: () => Route$9
	}),
	TutorRoute: Route.update({
		id: "/tutor",
		path: "/tutor",
		getParentRoute: () => Route$9
	})
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
