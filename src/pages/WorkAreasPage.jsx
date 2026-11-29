import Breadcrumb from "../components/Breadcrumb.jsx";
import CountPill from "../components/CountPill.jsx";
import SpokenText from "../components/SpokenText.jsx";
import { WORK_AREAS } from "../data/workAreas.js";

// All work areas (/work-areas), Figma: Final-work-areas.
// Two groups: "Available now" (white cards, the area name links to its
// page) and "Coming soon" (gray cards, no page yet). An area moves to
// "Available now" by itself once it has a tutorial (see workAreas.js).
// The pill shows finished tutorials ("1 tutorial"), not every task.
//
// Inside a card, a task is a link only when it has a tutorial; the others
// are plain text, with "coming soon" added for screen readers.
//
// Accessibility: <h1> page title, <h2> per group ("Available now"),
// <h3> per work area. The colored dots before the group names are
// decorative. Each card's task list is a real list, so NVDA says
// "list, 3 items".

const GROUPS = [
  {
    id: "available",
    title: "Available now",
    dot: "bg-brand",
    areas: WORK_AREAS.filter((area) => area.available),
  },
  {
    id: "coming-soon",
    title: "Coming soon",
    dot: "bg-[#8e8e8e]",
    areas: WORK_AREAS.filter((area) => !area.available),
  },
];

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 fill-none stroke-current stroke-2"
    >
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AreaCard({ area }) {
  const countId = `${area.slug}-count`;
  const available = area.available;

  return (
    <section
      aria-labelledby={`${area.slug}-heading`}
      className={`flex h-full flex-col overflow-hidden rounded-xl border ${
        available ? "border-card-line bg-white" : "border-line bg-muted-surface"
      }`}
    >
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-2">
        <h3
          id={`${area.slug}-heading`}
          className="text-xl leading-7 font-semibold"
        >
          {available ? (
            <a
              href={`/work-areas/${area.slug}`}
              aria-describedby={countId}
              className="rounded-sm underline-offset-4 hover:text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {area.name}
            </a>
          ) : (
            // The "Coming soon" pill right after says the rest
            area.name
          )}
        </h3>
        <CountPill
          id={countId}
          count={area.tutorialCount}
          comingSoon={!available}
        />
      </div>

      <ul aria-label={`${area.name} tasks`} className="pb-2">
        {area.tasks.map((task) => (
          <li
            key={task.slug}
            className={`border-t ${available ? "border-card-line" : "border-line"}`}
          >
            {task.href ? (
              <a
                href={task.href}
                className="flex items-center gap-1 px-4 py-2 text-base leading-[22px] text-muted-text underline-offset-4 hover:text-brand hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"
              >
                <Chevron />
                <SpokenText text={task.title} spoken={task.spoken} />
              </a>
            ) : (
              <span className="flex items-center gap-1 px-4 py-2 text-base leading-[22px] text-muted-text">
                {/* Spacer keeps names lined up with the linked ones */}
                <span aria-hidden="true" className="w-4 shrink-0" />
                <SpokenText text={task.title} spoken={task.spoken} />
                <span className="sr-only">, coming soon</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function WorkAreasPage() {
  return (
    <div className="flex flex-1 flex-col gap-8 px-6 py-10 sm:px-10 lg:px-20 lg:py-14">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "All work areas", current: true },
        ]}
      />

      <div className="flex flex-col gap-8 xl:flex-row xl:gap-6">
        <div className="flex flex-col gap-4 xl:w-[320px] xl:shrink-0">
          <h1 className="text-4xl tracking-[-0.02em] sm:text-5xl sm:leading-[60px]">
            All work areas
          </h1>
          <p className="text-base leading-[22px]">
            Explore practical AI guidance by discipline
          </p>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-8">
          {GROUPS.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`${group.id}-heading`}
              className="flex flex-col gap-6"
            >
              <h2
                id={`${group.id}-heading`}
                className="flex items-center gap-2.5 text-[28px] leading-[35px]"
              >
                <span
                  aria-hidden="true"
                  className={`h-3 w-3 shrink-0 rounded-full ${group.dot}`}
                />
                {group.title}
              </h2>
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.areas.map((area) => (
                  <li key={area.slug} className="grid">
                    <AreaCard area={area} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WorkAreasPage;
