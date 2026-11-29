import { useEffect, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import QuestionsPage from "./pages/QuestionsPage.jsx";
import WorkAreasPage from "./pages/WorkAreasPage.jsx";
import WorkAreaPage from "./pages/WorkAreaPage.jsx";
import TutorialPage from "./pages/TutorialPage.jsx";
import TutorialStepPage from "./pages/TutorialStepPage.jsx";
import TutorialFinishedPage from "./pages/TutorialFinishedPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import {
  BASICS_AREA,
  BASICS_TASK,
  getTask,
  getWorkArea,
} from "./data/workAreas.js";
import { getTutorial } from "./data/tutorials.js";
import { handleLinkClick, startHistory } from "./lib/history.js";

// Routing: the page address picks the page (lib/history.js explains how).
//   /                                    homepage
//   /work-areas                          All work areas
//   /work-areas/ux-ui                    one work area's page
//   /work-areas/ux-ui/<task>             a task's tutorial overview (a task
//                                        with no tutorial yet: its work area)
//   /work-areas/ux-ui/<task>/step-2      one tutorial step
//   /work-areas/ux-ui/<task>/done        "Tutorial finished"
//   /basics, /basics/step-2, /basics/done  the AI basics tutorial
//   /search?q=user%20interviews          search results
//   /about                               About page
//   /questions                           questions page
//   anything else                        "Page not found"
// If the squad adds React Router later, this is the only place to change.
const TASK_ROUTE =
  /^\/work-areas\/([\w-]+)\/([\w-]+)(?:\/(?:step-(\d+)|(done)))?$/;

// The overview, one step, or "finished" for a task that has a tutorial
function tutorialRoute(area, task, step, done) {
  const tutorial = getTutorial(area.slug, task.slug);
  const stepNumber = Number(step);
  if (stepNumber >= 1 && stepNumber <= tutorial.steps.length) {
    return { page: "tutorial-step", area, task, tutorial, stepNumber };
  }
  if (done) return { page: "tutorial-done", area, task, tutorial };
  return { page: "tutorial", area, task, tutorial };
}

function getRoute() {
  // "/work-areas/" and "/work-areas" are the same page
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/work-areas") return { page: "work-areas" };
  if (path === "/questions") return { page: "questions" };
  if (path === "/about") return { page: "about" };

  if (path === "/search") {
    const params = new URLSearchParams(window.location.search);
    return { page: "search", query: (params.get("q") ?? "").trim() };
  }

  const basicsMatch = path.match(/^\/basics(?:\/(?:step-(\d+)|(done)))?$/);
  if (basicsMatch) {
    return tutorialRoute(
      BASICS_AREA,
      BASICS_TASK,
      basicsMatch[1],
      basicsMatch[2]
    );
  }

  const areaMatch = path.match(/^\/work-areas\/([\w-]+)$/);
  if (areaMatch) {
    const area = getWorkArea(areaMatch[1]);
    if (!area) return { page: "not-found" }; // typo or very old link
    // A "coming soon" area has no page yet: show the full list
    return area.available
      ? { page: "work-area", area }
      : { page: "work-areas" };
  }

  const taskMatch = path.match(TASK_ROUTE);
  if (taskMatch) {
    const [, areaSlug, taskSlug, step, done] = taskMatch;
    const area = getWorkArea(areaSlug);
    if (!area) return { page: "not-found" };
    if (!area.available) return { page: "work-areas" };
    const task = getTask(area, taskSlug);
    if (!task) return { page: "not-found" };
    // A task without a tutorial yet goes to its work area, where it's
    // listed under "Coming soon"
    if (!task.hasTutorial) return { page: "work-area", area };
    return tutorialRoute(area, task, step, done);
  }

  if (path === "/") return { page: "home" };
  return { page: "not-found" };
}

// Each page's browser tab title, so tabs and history are easy to tell apart
// (screen readers also announce the title when a page loads)
function getTitle(route) {
  const site = "GroundWork";
  switch (route.page) {
    case "work-areas":
      return `All work areas · ${site}`;
    case "work-area":
      return `${route.area.name} · ${site}`;
    case "tutorial":
      return `${route.task.title} · ${route.area.name} · ${site}`;
    case "tutorial-step": {
      const { stepNumber, tutorial, task } = route;
      const step = tutorial.steps[stepNumber - 1];
      return `Step ${stepNumber} of ${tutorial.steps.length}: ${step.title} · ${task.title} · ${site}`;
    }
    case "tutorial-done":
      return `Tutorial finished · ${route.task.title} · ${site}`;
    case "search":
      return route.query
        ? `Search results for “${route.query}” · ${site}`
        : `Search · ${site}`;
    case "about":
      return `About · ${site}`;
    case "questions":
      return `Tell us a bit about you · ${site}`;
    case "not-found":
      return `Page not found · ${site}`;
    default:
      return site;
  }
}

function Page({ route }) {
  switch (route.page) {
    case "work-areas":
      return <WorkAreasPage />;
    case "work-area":
      return <WorkAreaPage area={route.area} />;
    case "tutorial":
      return <TutorialPage {...route} />;
    case "tutorial-step":
      return <TutorialStepPage {...route} />;
    case "tutorial-done":
      return <TutorialFinishedPage {...route} />;
    case "search":
      return <SearchPage query={route.query} />;
    case "about":
      return <AboutPage />;
    case "questions":
      return <QuestionsPage />;
    case "not-found":
      return <NotFoundPage />;
    default:
      return <HomePage />;
  }
}

// The page part of the address, used as a React key so each page (and each
// tutorial step) starts with fresh state. "#section" is left out on purpose:
// jumping to a section of a page shouldn't reset it.
function currentUrl() {
  return window.location.pathname + window.location.search;
}

// min-h-screen + flex-col lets <main> grow (flex-1) so the
// footer always sits at the bottom, matching the mockup.
function App() {
  const [route, setRoute] = useState(getRoute);
  // The URL when this route was picked: used as a React key so each page
  // (and each tutorial step) starts with fresh filters and state
  const [routeKey, setRouteKey] = useState(currentUrl);
  const isFirstRender = useRef(true);
  const scrollTarget = useRef(0);

  useEffect(() => {
    // Runs after every navigation (a link click or back/forward), with the
    // scroll position to restore: 0 for a new page, the saved spot when
    // you go back to one
    startHistory((scrollY) => {
      scrollTarget.current = scrollY;
      setRoute(getRoute());
      setRouteKey(currentUrl());
    });
    // Links to pages of this site open without a full reload
    // (lib/history.js). Pressing Enter on a link fires "click" too.
    document.addEventListener("click", handleLinkClick);
    return () => document.removeEventListener("click", handleLinkClick);
  }, []);

  useEffect(() => {
    document.title = getTitle(route);

    // After navigating (not on first load), move keyboard focus to the new
    // page's <h1>. Otherwise focus stays on the link you clicked, which no
    // longer exists, and screen reader users don't hear that the page changed.
    // index.css shows a focus ring on it for keyboard users, so focus never
    // seems to "disappear" after pressing Enter on a link.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    // New pages start at the top; going back puts you where you were
    window.scrollTo(0, scrollTarget.current);
    // A page can point at a more useful heading with data-focus-heading
    // (tutorial steps focus the step title, not the tutorial name)
    const heading =
      document.querySelector("main [data-focus-heading]") ??
      document.querySelector("main h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1"); // focusable by script only
      heading.focus({ preventScroll: true });
    }
  }, [route]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header page={route.page} />
      {/* One <main> for every page. id="main-content" is the skip link's
          target; tabIndex={-1} lets script focus it without adding a Tab stop. */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 flex-col focus:outline-none"
      >
        <Page key={routeKey} route={route} />
      </main>
      <Footer page={route.page} />
    </div>
  );
}

export default App;
