import { useId } from "react";
import CountPill from "./CountPill.jsx";

// Homepage card for one work area (Figma: work-area-card). The whole card is clickable,
// but only the title is the actual link (the "stretched link" pattern):
// the link's ::after covers the card, so mouse users can click anywhere,
// while screen readers hear one short link name ("UX/UI") instead of
// the entire card's text. has-[a:focus-visible] draws the focus ring
// around the whole card when the link is focused with the keyboard.
//
// aria-describedby links the description and tutorial count to the link,
// so tabbing to it reads the whole card: "UX/UI, link. Research, design
// and test products. 1 tutorial" instead of just "UX/UI". (QA feedback, Oct 10)
//
// An area with no finished tutorials yet (available = false) is a gray
// card with no link and no arrow, and a "Coming soon" pill. It isn't in
// the Tab order, since there's nowhere to go; screen readers still read
// it when browsing ("Data Analysis, heading level 3 … Coming soon").
function WorkAreaCard({
  name,
  description,
  tutorialCount,
  href,
  available = true,
  headingLevel = 3,
}) {
  const Heading = `h${headingLevel}`;
  const id = useId();
  const descriptionId = `${id}-description`;
  const countId = `${id}-count`;

  return (
    <article
      className={`relative flex h-full flex-col justify-between gap-2 rounded-xl border p-4 ${
        available
          ? "border-card-line bg-white transition-shadow hover:shadow-md has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-brand"
          : "border-line bg-muted-surface"
      }`}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <Heading className="text-xl leading-7 font-semibold">
            {available ? (
              <a
                href={href}
                aria-describedby={
                  description ? `${descriptionId} ${countId}` : countId
                }
                className="after:absolute after:inset-0 after:rounded-xl focus:outline-none"
              >
                {name}
              </a>
            ) : (
              name
            )}
          </Heading>
          {/* Decorative arrow: the link text already says where it goes */}
          {available && (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 fill-none stroke-ink stroke-2"
            >
              <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" />
            </svg>
          )}
        </div>
        {description && (
          <p id={descriptionId} className="text-base leading-[22px]">
            {description}
          </p>
        )}
      </div>
      <div>
        <CountPill id={countId} count={tutorialCount} comingSoon={!available} />
      </div>
    </article>
  );
}

export default WorkAreaCard;
