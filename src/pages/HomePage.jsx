import { useState } from "react";
import SearchForm from "../components/SearchForm.jsx";
import WorkAreaCard from "../components/WorkAreaCard.jsx";
import { WORK_AREAS } from "../data/workAreas.js";

// Homepage (Figma: Final - homepage-work-areas).
//
// Accessibility:
// - One <h1> (the hero headline); each section below has its own <h2>, and
//   cards use <h3>, so NVDA's heading list reads like an outline.
// - The hero photo is decorative (alt=""): it shows people learning
//   together but adds no information, so screen readers skip it.
// - "How it works" is an ordered list; the "01" badges are hidden from
//   screen readers, since the list already says "1 of 3".

const FEATURED_AREAS = WORK_AREAS.filter((area) => area.featured);

const HOW_IT_WORKS = [
  {
    title: "Understand it",
    text: "Learn the basics without wading through jargon.",
  },
  { title: "Try it", text: "Follow along with real tools on real tasks." },
  { title: "Use it", text: "Walk away with skills you can apply at work." },
];

// "Start with the basics" opens the AI basics intro tutorial
const BASICS_HREF = "/basics";

const primaryButton =
  "inline-block rounded-full bg-brand px-6 py-2 text-base leading-[22px] font-semibold text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const outlineButton =
  "inline-block rounded-full border border-brand bg-white px-[21px] py-2 text-base leading-[22px] font-semibold text-brand hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

// The hero photo. Drop the image at public/images/hero.jpg and it shows up;
// until then (or if it fails to load) a soft placeholder fills the space.
// Photo: "three women beside table looking at MacBook" by Christina @
// wocintechchat.com M (@wocintechchat) on Unsplash, Unsplash License.
// On wide screens the hero grows with the window (400–560px tall), so
// the photo never gets so wide and short that heads get cut off;
// object-[95%_25%] keeps all three faces in frame when it crops.
function HeroImage() {
  const [failed, setFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="relative min-h-64 flex-1 overflow-hidden sm:min-h-[360px] lg:min-h-[420px] xl:min-h-0"
    >
      {failed ? (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--color-brand-line),var(--color-page))]" />
      ) : (
        <img
          src="/images/hero.jpg"
          alt=""
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-[95%_25%]"
        />
      )}
      {/* Fades the photo into the purple on the left, like the design
          (only when the photo sits beside the text, on wide screens) */}
      <div className="absolute inset-0 hidden bg-[linear-gradient(268deg,rgb(243_232_255/0)_65%,var(--color-brand-soft)_99%)] xl:block" />
    </div>
  );
}

function HomePage() {
  return (
    <div className="flex flex-col gap-16 px-6 pt-10 pb-12 sm:px-10 lg:px-20 lg:pt-16">
      {/* Hero */}
      <section className="flex flex-col-reverse overflow-hidden rounded-3xl bg-brand-soft xl:min-h-[clamp(400px,30vw,560px)] xl:flex-row">
        <div className="flex flex-col justify-center gap-3 p-6 sm:p-10 xl:w-[700px] xl:shrink-0 lg:p-16">
          <h1 className="text-3xl leading-tight tracking-[-0.02em] sm:text-[40px] sm:leading-[50px]">
            <span className="xl:whitespace-nowrap">
              Learn how you can work with AI —
            </span>{" "}
            <span className="text-brand sm:block">one tutorial at a time.</span>
          </h1>
          <div className="flex flex-col gap-6">
            <p className="text-base leading-[22px]">
              AI is changing how work gets done. Build your foundation at your
              pace.
            </p>
            {/* Goes to the search results page (/search?q=...) */}
            <SearchForm />
          </div>
        </div>
        <HeroImage />
      </section>

      {/* Work areas */}
      <section
        aria-labelledby="browse-heading"
        className="flex flex-col gap-6 xl:flex-row"
      >
        <div className="flex flex-col items-start gap-6 xl:w-[302px] xl:shrink-0">
          <h2
            id="browse-heading"
            className="text-[28px] leading-[35px] font-normal"
          >
            Step-by-step tutorials for tech industry tasks
          </h2>
          <a href="/work-areas" className={outlineButton}>
            See all work areas
          </a>
        </div>

        <ul className="grid flex-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_AREAS.map((area) => (
            <li key={area.slug} className="grid">
              <WorkAreaCard
                name={area.name}
                description={area.description}
                tutorialCount={area.tutorialCount}
                available={area.available}
                href={`/work-areas/${area.slug}`}
              />
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="flex flex-col gap-6">
        <h2
          id="how-heading"
          className="text-center text-[28px] leading-[35px] font-normal"
        >
          Bring the curiosity. We’ll help with the groundwork.
        </h2>
        <ol className="grid gap-6 sm:grid-cols-3">
          {HOW_IT_WORKS.map((item, index) => (
            <li
              key={item.title}
              className="flex flex-col gap-4 rounded-xl border border-card-line bg-white p-4"
            >
              <span
                aria-hidden="true"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-brand-soft text-base leading-[18px] font-semibold text-brand"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl leading-7 font-semibold">
                  {item.title}
                </h3>
                <p className="text-base leading-[22px]">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Get started */}
      <section
        aria-labelledby="start-heading"
        className="flex flex-col items-center gap-3 rounded-2xl border border-brand-line bg-white px-6 py-8 text-center sm:px-10"
      >
        <h2 id="start-heading" className="text-[28px] leading-[35px]">
          No account needed. Pick a tutorial and start.
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="/work-areas" className={primaryButton}>
            Browse Tutorials
          </a>
          <a href={BASICS_HREF} className={outlineButton}>
            Start with the basics
          </a>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
