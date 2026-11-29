// Site footer (Figma: About on the left). `page` marks the link with
// aria-current="page" on the About page, so screen readers say
// "About, current page".
function Footer({ page }) {
  return (
    <footer className="bg-white shadow-[0_-2px_6.8px_rgba(0,0,0,0.05)]">
      <nav aria-label="Footer" className="px-6 py-6 sm:px-10 lg:px-20">
        <a
          href="/about"
          aria-current={page === "about" ? "page" : undefined}
          className="rounded-sm text-base font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-[current=page]:underline"
        >
          About
        </a>
      </nav>
    </footer>
  );
}

export default Footer;
