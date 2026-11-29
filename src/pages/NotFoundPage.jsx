import SearchForm from "../components/SearchForm.jsx";

// "Page not found", for any address the site doesn't know (a typo, an old
// or broken link). Shown instead of quietly sending people to the
// homepage, which is confusing: you click a link and land somewhere else
// with no explanation.
//
// Accessibility:
// - The browser tab title says "Page not found", and NVDA reads the <h1>
//   first, so screen reader users hear right away what happened.
// - It offers the three ways forward people usually want: search, browse
//   all work areas, or go home.
//
// Netlify still answers these addresses with the site (public/_redirects),
// so the page is drawn here in the app.

const primaryButton =
  "inline-block rounded-full bg-brand px-6 py-2 text-base leading-[22px] font-semibold text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const outlineButton =
  "inline-block rounded-full border border-brand bg-white px-[21px] py-2 text-base leading-[22px] font-semibold text-brand hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function NotFoundPage() {
  return (
    <div className="flex flex-1 flex-col px-6 py-10 sm:px-10 lg:px-20 lg:py-14">
      <div className="flex max-w-2xl flex-col gap-6">
        <p className="text-base leading-[18px] font-semibold text-brand">
          Page not found
        </p>
        <h1 className="text-4xl tracking-[-0.02em] sm:text-5xl sm:leading-[60px]">
          We can’t find that page
        </h1>
        <p className="text-base leading-[22px]">
          The link may be mistyped, or the page may have moved. Try searching
          for a task, or browse what’s available.
        </p>
        <SearchForm />
        <div className="flex flex-wrap gap-4">
          <a href="/work-areas" className={primaryButton}>
            Browse all work areas
          </a>
          <a href="/" className={outlineButton}>
            Go to the homepage
          </a>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
