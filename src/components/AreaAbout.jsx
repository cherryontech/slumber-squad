import { useId, useState } from "react";

// "What's UX/UI?" card at the top of each work area page (Dec 1 mockup):
// what the field is, which skills carry over to other work, and related
// careers. Content lives in data/areaDetails.js.
//
// It's collapsible so the tasks stay near the top of the page:
// - Collapsed: the title and the first paragraph, plus "Read more".
// - Expanded: everything, plus "Read less".
// Areas whose tutorials are "coming soon" start expanded, since this copy
// is the main thing on those pages (defaultOpen).
//
// Accessibility:
// - "Read more" is a real <button> with aria-expanded and aria-controls,
//   so NVDA says "Read more about UX/UI, button, collapsed". Its visible
//   text is short; the sr-only part says what it expands.
// - The hidden part uses the `hidden` attribute, so screen readers skip it
//   when it's collapsed, and keyboard focus stays on the button when it
//   opens or closes.
// - <h2> for the card title, <h3> for each part, so NVDA users can jump
//   between "Where these skills carry over" and "Adjacent careers".
function Chevron({ open }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`h-4 w-4 fill-none stroke-current stroke-2 transition-transform motion-reduce:transition-none ${
        open ? "rotate-180" : ""
      }`}
    >
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AreaAbout({ name, details, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const moreId = `${id}-more`;
  const headingId = `${id}-heading`;

  const {
    whatItIs = [],
    carryOverIntro,
    carryOver = [],
    careersIntro,
    careers = [],
    closing,
  } = details;
  const [firstParagraph, ...otherParagraphs] = whatItIs;

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-3 rounded-xl border border-card-line bg-white p-5 text-base leading-[22px] sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id={headingId} className="text-xl leading-7 font-semibold">
          What’s {name}?
        </h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={moreId}
          onClick={() => setOpen((value) => !value)}
          className="flex shrink-0 items-center gap-1 rounded-md px-1 py-1 text-base font-semibold text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {open ? "Read less" : "Read more"}
          <span className="sr-only"> about {name}</span>
          <Chevron open={open} />
        </button>
      </div>

      {firstParagraph && <p className="max-w-4xl">{firstParagraph}</p>}

      <div id={moreId} hidden={!open} className="flex flex-col gap-6">
        {otherParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="max-w-4xl">
            {paragraph}
          </p>
        ))}

        {carryOver.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="text-lg leading-6 font-semibold">
              Where these skills carry over
            </h3>
            {carryOverIntro && <p>{carryOverIntro}</p>}
            <ul className="flex max-w-4xl list-disc flex-col gap-1.5 pl-6 marker:text-brand">
              {carryOver.map((item) => (
                <li key={item.label}>
                  <strong className="font-semibold">{item.label}</strong>{" "}
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        )}

        {careers.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="text-lg leading-6 font-semibold">
              Adjacent careers
            </h3>
            {careersIntro && <p>{careersIntro}</p>}
            <ul className="mt-1 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {careers.map((career) => (
                <li
                  key={career.role}
                  className="flex flex-col gap-1 rounded-lg bg-brand-soft p-4"
                >
                  <strong className="font-semibold text-brand-deep">
                    {career.role}
                  </strong>
                  <span>{career.text}</span>
                </li>
              ))}
            </ul>
            {closing && <p className="mt-2 max-w-4xl">{closing}</p>}
          </div>
        )}
      </div>
    </section>
  );
}

export default AreaAbout;
