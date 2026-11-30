import Logo from "./Logo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

// Site header (Figma: site-header): the GroundWork logo on the left, linking
// home, and an "Explore Work Areas" button and the light/dark mode toggle
// on the right.
// `page` marks the button with aria-current="page" while you're on the
// All work areas page, so screen readers say "Explore Work Areas, current
// page".
//
// "Skip to main content" is the first Tab stop on every page, so keyboard
// and screen reader users can jump past the header. It stays hidden until
// it's focused. It points at <main id="main-content"> in App.jsx; the click
// handler moves focus there (and keeps "#main-content" out of the address
// bar), so the next Tab goes to the first link or control on the page.
function skipToMain(event) {
  event.preventDefault();
  document.getElementById("main-content")?.focus();
}

function Header({ page }) {
  return (
    <header className="bg-white">
      <a
        href="#main-content"
        onClick={skipToMain}
        className="sr-only rounded-full bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:outline-2 focus:outline-offset-2 focus:outline-brand"
      >
        Skip to main content
      </a>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 sm:gap-x-6 px-6 py-5 sm:px-10 lg:px-20">
        <a
          href="/"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <Logo />
          <span className="sr-only">, home</span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav aria-label="Main">
            <a
              href="/work-areas"
              aria-current={page === "work-areas" ? "page" : undefined}
              className="inline-block rounded-full border border-brand px-5 py-2 text-base leading-[22px] font-semibold text-brand hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-[current=page]:bg-brand-soft"
            >
              {/* Just "Work Areas" on small phones so the header fits on
                  one line; the link still says where it goes */}
              <span className="max-sm:hidden">Explore </span>Work Areas
            </a>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default Header;
