// Page navigation for the whole site, without a routing library.
//
// Links are normal addresses ("/work-areas/ux-ui"), not "#work-areas/ux-ui".
// That matters because "#" links are meant to jump to a spot on the SAME
// page, so accessibility checkers (Sa11y) reported every one of them as a
// "broken same-page link", and search engines can't see "#" pages.
//
// How it works:
// - A click on any link to a page of this site (href starting with "/")
//   is caught in App.jsx and turned into navigate(href): the address bar
//   changes and React shows the new page, with no full reload.
// - Back/forward buttons fire "popstate", which shows the right page again.
// - Netlify sends every address to index.html (public/_redirects), so
//   opening or refreshing any page works too.
//
// Back button + scroll memory (mockup note: "Go back: Return to the previous
// meaningful page, not merely browser history, when opened from a deep link.
// Preserve scroll position."): every history entry gets a small label in
// history.state: { idx, key }.
//   idx  how many pages deep into this visit we are (0 = the first page).
//        If idx is 0, the page was opened from a link, bookmark or new tab,
//        so "Back" goes to the page's parent (e.g. Home) instead of leaving
//        the site.
//   key  identifies the entry, so we can remember its scroll position and
//        put you back in the same spot when you return with Back or the
//        browser's back/forward buttons.

let lastIdx = 0;
let started = false;
let listener = () => {};
const scrollPositions = new Map();

function newKey() {
  return Math.random().toString(36).slice(2);
}

// Old links from before this change ("/#work-areas/ux-ui") still work:
// they're rewritten to the new address once, before the first page shows
// (main.jsx calls this before React starts).
export function upgradeOldHashLink() {
  const { hash } = window.location;
  if (/^#(work-areas|search|about)/.test(hash)) {
    window.history.replaceState(null, "", "/" + hash.slice(1));
  }
}

// Call once when the app starts. onChange(scrollY) runs after every
// navigation, with the scroll position to restore (0 for a new page).
export function startHistory(onChange) {
  listener = onChange;
  if (started) return; // React dev mode runs effects twice
  started = true;
  // We restore scroll ourselves; stop the browser from also trying
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }
  const state = window.history.state;
  if (typeof state?.idx !== "number") {
    window.history.replaceState({ idx: 0, key: newKey() }, "");
  }
  lastIdx = window.history.state.idx;

  window.addEventListener(
    "scroll",
    () => scrollPositions.set(window.history.state?.key, window.scrollY),
    { passive: true }
  );

  // Browser back/forward: an entry we labeled before
  window.addEventListener("popstate", () => {
    const state = window.history.state;
    lastIdx = state?.idx ?? 0;
    listener(scrollPositions.get(state?.key) ?? 0);
  });
}

// Go to a page of this site, e.g. navigate("/work-areas/ux-ui")
export function navigate(href) {
  const url = new URL(href, window.location.href);
  const same =
    url.pathname === window.location.pathname &&
    url.search === window.location.search;
  if (same && url.hash) {
    // Only a "#section" on this page: let the page handle it
    window.history.replaceState(window.history.state, "", url.href);
    return;
  }
  lastIdx += 1;
  window.history.pushState({ idx: lastIdx, key: newKey() }, "", url.href);
  listener(0);
}

// App.jsx: one click handler for the whole site. Plain left-clicks on links
// to this site become navigate(); Ctrl/Cmd-click, middle-click, "open in new
// tab", downloads and links to other sites work as normal.
export function handleLinkClick(event) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }
  const link = event.target.closest("a[href]");
  if (!link || link.target || link.hasAttribute("download")) return;
  const href = link.getAttribute("href");
  if (!href.startsWith("/") || href.startsWith("//")) return;
  event.preventDefault();
  navigate(href);
}

// onClick for a "Back" link whose href is the fallback (parent) page.
// If there's an earlier page from this visit, go back to it (scroll position
// included); otherwise let the link take you to the fallback.
export function goBack(event) {
  if ((window.history.state?.idx ?? 0) > 0) {
    event.preventDefault();
    window.history.back();
  }
}
