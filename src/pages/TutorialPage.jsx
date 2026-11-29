import { useEffect, useState } from "react";
import Breadcrumb from "../components/Breadcrumb.jsx";
import { areaTrail } from "../data/workAreas.js";
import CopyButton from "../components/CopyButton.jsx";
import PromptText from "../components/PromptText.jsx";
import SpokenText from "../components/SpokenText.jsx";
import ToolLogo from "../components/ToolLogo.jsx";
import { getProgress } from "../lib/storage.js";

// Tutorial overview, e.g. /work-areas/ux-ui/prepare-interview-questions
// (Figma: FInal- task-details). Content comes from data/tutorials.js.
//
// Accessibility:
// - "Steps" in the banner is an ordered list of links to each step.
// - "On this page" is a <nav> with a numbered list of the 6 sections.
//   Each link points at its section heading ("#prompt-heading"). The click
//   handler also moves keyboard focus to that heading, so screen readers
//   read it right away and the next Tab continues from there.
// - The section you're reading is highlighted in that list and marked
//   aria-current (NVDA: "current").
// - The "01", "02" badges are hidden from screen readers; the ordered list
//   already says "1 of 6", and "zero one" is just noise.
// - The copy button is icon-only on screen, but its name is "Copy prompt",
//   and it announces "Prompt copied to clipboard".

const SECTIONS = [
  { id: "how-ai-can-help", title: "How AI can help" },
  { id: "before-you-start", title: "Before you start" },
  { id: "tools", title: "Tools you can use" },
  { id: "prompt", title: "Prompt" },
  { id: "example", title: "See it in action" },
  { id: "check", title: "Check your result" },
];

const pad = (number) => String(number).padStart(2, "0");

function jumpToSection(event, id) {
  event.preventDefault();
  const heading = document.getElementById(`${id}-heading`);
  if (!heading) return;
  heading.setAttribute("tabindex", "-1"); // focusable by script only
  heading.scrollIntoView({ block: "start" });
  heading.focus({ preventScroll: true });
}

// Which section is at the top of the screen right now
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.dataset.section);
      },
      // A section counts as "current" when it's in the top third
      { rootMargin: "0px 0px -66% 0px" }
    );
    document
      .querySelectorAll("[data-section]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return [active, setActive];
}

function Section({ number, id, title, children }) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      data-section={id}
      className="flex scroll-mt-6 flex-col gap-4"
    >
      <h2
        id={`${id}-heading`}
        className="flex scroll-mt-6 items-center gap-2 text-2xl leading-8 font-semibold"
      >
        <span
          aria-hidden="true"
          className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-lg bg-brand-soft text-base leading-[18px] font-semibold text-brand"
        >
          {pad(number)}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function CircleCheck() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 fill-none stroke-ink stroke-[1.5]"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TutorialPage({ area, task, tutorial }) {
  const key = `${area.slug}/${task.slug}`;
  const progress = getProgress(key);
  const total = tutorial.steps.length;
  const [activeSection, setActiveSection] = useActiveSection();

  // Pick up where you left off (saved on this device)
  const resumeStep = progress.done ? 1 : Math.max(1, progress.step);
  const startLabel = progress.done
    ? "Start tutorial again"
    : progress.step > 1
      ? `Continue tutorial (step ${progress.step} of ${total})`
      : "Start tutorial";

  const tags = [
    tutorial.level,
    tutorial.topic,
    task.minutes && `${task.minutes} mins`,
  ].filter(Boolean);

  return (
    <div className="flex flex-1 flex-col">
      {/* Light blue top: breadcrumb + purple title banner */}
      <div className="flex flex-col gap-6 px-6 pt-8 pb-10 sm:px-10 lg:px-20">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            ...areaTrail(area),
            { label: task.title, current: true },
          ]}
        />
        <div className="flex flex-col gap-6 rounded-3xl bg-brand-soft p-6 sm:p-8">
          <div className="flex flex-col gap-4">
            <ul aria-label="Tags" className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex h-[26px] items-center rounded-full bg-white px-3 text-base leading-[18px] text-brand-deep"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-4xl break-words sm:text-5xl sm:leading-[60px]">
                <SpokenText text={task.title} spoken={task.spoken} />
              </h1>
              <a
                href={`${task.href}/step-${resumeStep}`}
                className="shrink-0 rounded-full bg-brand px-[21px] py-2 text-base leading-[22px] font-semibold text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {startLabel}
              </a>
            </div>
            <p className="text-base leading-[22px]">{tutorial.intro}</p>
          </div>

          {/* Steps: numbered circles joined by a line (desktop), each a link */}
          <div className="flex flex-col gap-3">
            <h2
              id="steps-heading"
              className="text-base leading-[18px] font-semibold"
            >
              Steps
            </h2>
            <ol
              aria-labelledby="steps-heading"
              className="grid gap-3 md:grid-cols-5 md:gap-0"
            >
              {tutorial.steps.map((step, index) => (
                <li key={step.title} className="relative md:pr-4">
                  {/* Line to the next circle (decorative) */}
                  {index < total - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-3 left-6 hidden h-px w-[calc(100%-24px)] bg-brand md:block"
                    />
                  )}
                  <a
                    href={`${task.href}/step-${index + 1}`}
                    className="group flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:flex-col md:items-start"
                  >
                    <span
                      aria-hidden="true"
                      className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-brand bg-white text-sm font-semibold text-brand group-hover:bg-brand-line"
                    >
                      {index + 1}
                    </span>
                    <span className="text-base leading-[22px] underline-offset-4 group-hover:underline">
                      {step.title}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Light gray content area */}
      <div className="grid flex-1 gap-10 bg-surface px-6 py-10 sm:px-10 lg:grid-cols-[12rem_1fr] lg:gap-6 lg:px-20">
        {/* On this page (sticks to the top while scrolling on desktop) */}
        <nav
          aria-labelledby="on-this-page"
          className="lg:sticky lg:top-6 lg:self-start"
        >
          <h2
            id="on-this-page"
            className="text-sm leading-[17px] font-semibold"
          >
            On this page:
          </h2>
          <ol className="mt-3 grid gap-1.5">
            {SECTIONS.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}-heading`}
                  aria-current={
                    activeSection === section.id ? "true" : undefined
                  }
                  onClick={(event) => {
                    setActiveSection(section.id);
                    jumpToSection(event, section.id);
                  }}
                  className="flex gap-2 rounded-md bg-white px-2 py-1.5 text-base leading-[18px] hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-[current=true]:bg-brand-soft aria-[current=true]:font-semibold aria-[current=true]:text-brand"
                >
                  <span aria-hidden="true">{pad(index + 1)}</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex min-w-0 flex-col gap-10 text-base leading-[22px]">
          <Section number={1} {...SECTIONS[0]}>
            <p>{tutorial.howAiCanHelp}</p>
          </Section>

          <Section number={2} {...SECTIONS[1]}>
            <ul className="grid gap-4 sm:grid-cols-3">
              {tutorial.beforeYouStart.map((card) => (
                <li
                  key={card.title}
                  className="flex flex-col gap-1 rounded-xl bg-page p-5"
                >
                  <h3 className="flex items-center gap-2 font-semibold">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-info-strong"
                    />
                    {card.title}
                  </h3>
                  <p>{card.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section number={3} {...SECTIONS[2]}>
            <p>{tutorial.toolsIntro}</p>
            <ul className="grid gap-4 sm:grid-cols-3">
              {tutorial.tools.map((tool) => (
                <li
                  key={tool.name}
                  className="flex items-center gap-3 rounded-xl border border-card-line bg-white p-4"
                >
                  <ToolLogo src={tool.logo} />
                  <h3 className="text-xl leading-7 font-semibold">
                    {tool.name}
                  </h3>
                </li>
              ))}
            </ul>
          </Section>

          <Section number={4} {...SECTIONS[3]}>
            <p>
              Copy this prompt, then replace the highlighted parts in [brackets]
              with your own details.
            </p>
            <div className="relative rounded-2xl border border-card-line bg-brand-faint py-6 pr-16 pl-6">
              <p>
                <PromptText text={tutorial.prompt} />
              </p>
              <div className="absolute top-4 right-4">
                <CopyButton text={tutorial.prompt} />
              </div>
            </div>
          </Section>

          <Section number={5} {...SECTIONS[4]}>
            <p>{tutorial.exampleIntro}</p>
            <div className="rounded-2xl border border-card-line bg-brand-faint p-6">
              <p>{tutorial.example}</p>
            </div>
          </Section>

          <Section number={6} {...SECTIONS[5]}>
            <p>{tutorial.checklistIntro}</p>
            <ul className="grid gap-x-8 gap-y-6 rounded-2xl bg-info p-6 sm:grid-cols-2">
              {tutorial.checklist.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CircleCheck />
                  {item}
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </div>
  );
}

export default TutorialPage;
