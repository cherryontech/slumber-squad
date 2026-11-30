// Site footer (Figma: About on the left), plus a credit line and the
// project's GitHub link on the right.
//
// Accessibility:
// - The links are in a <nav aria-label="Footer">, so screen reader users
//   can jump to it like the main menu.
// - `page` marks the About link with aria-current="page" on the About page,
//   so NVDA says "About, current page".
// - The GitHub link opens in the same tab (no surprise new windows). Its
//   name, "GitHub", already says where it goes.

const linkClass =
  "rounded-sm text-base font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-[current=page]:underline";

function Footer({ page }) {
  return (
    <footer className="bg-white shadow-[0_-2px_6.8px_rgba(0,0,0,0.05)]">
      <div className="flex flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-20">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a
                href="/about"
                aria-current={page === "about" ? "page" : undefined}
                className={linkClass}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="https://github.com/cherryontech/slumber-squad"
                className={linkClass}
              >
                GitHub
              </a>
            </li>
          </ul>
        </nav>
        <p className="text-base leading-[22px] text-ink-muted">
          Built by Slumber Squad at Cherry on Tech
        </p>
      </div>
    </footer>
  );
}

export default Footer;
