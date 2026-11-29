import { useEffect } from "react";
import Breadcrumb from "../components/Breadcrumb.jsx";
import { areaTrail } from "../data/workAreas.js";
import CopyButton from "../components/CopyButton.jsx";
import PromptText from "../components/PromptText.jsx";
import SpokenText from "../components/SpokenText.jsx";
import { getProgress, resetProgress, saveProgress } from "../lib/storage.js";

// One tutorial step, e.g. /work-areas/ux-ui/prepare-interview-questions/step-2
// (Figma: final-tutorial-step 1–5). The boxes on each step ("panels") come
// from data/tutorials.js.
//
// Accessibility:
// - The stepper is a <nav> with an ordered list. The current step has
//   aria-current="step" (NVDA: "current step"), finished steps say
//   "completed". On phones the step names are visually hidden to save
//   space (just the numbered circles show), but screen readers still get them.
// - After Next / Previous, focus moves to the step's title (data-focus-heading,
//   see App.jsx), so screen readers announce "Review your questions" instead
//   of repeating the tutorial name.
// - Bullet lists are real lists; the purple dots are decorative.
// - Each prompt has a copy button ("Copy prompt") that announces
//   "Prompt copied to clipboard".
//
// Progress is saved in this browser (lib/storage.js) so the overview can
// offer "Continue tutorial".

const outlineButton =
  "rounded-full border border-brand bg-white px-[21px] py-2 text-base leading-[22px] font-semibold text-brand hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const primaryButton =
  "rounded-full border border-brand bg-brand px-[21px] py-2 text-base leading-[22px] font-semibold text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function CheckMark({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`fill-none stroke-current ${className}`}
    >
      <path d="m6 12 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// "Goal" + "What do you want to understand?", or just the text
function BulletList({ heading, intro, items }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg leading-[22px]">{heading}</h3>
      {intro && <p className="-mt-2 text-base leading-[18px]">{intro}</p>}
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item.text} className="text-base leading-[18px]">
            <span className="flex items-start gap-1">
              <span
                aria-hidden="true"
                className="mt-[5px] h-2 w-2 shrink-0 rounded-full bg-brand"
              />
              {item.label ? (
                <strong className="font-bold">{item.label}:</strong>
              ) : (
                item.text
              )}
            </span>
            {item.label && <span className="mt-1 block">{item.text}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Panel({ panel }) {
  const box = "rounded-2xl border border-card-line bg-white p-6";

  if (panel.type === "compare") {
    return (
      <div className={`${box} grid gap-6 md:grid-cols-2 md:gap-0`}>
        <div className="md:pr-6">
          <BulletList {...panel.left} />
        </div>
        <div className="border-t border-card-line pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-6">
          <BulletList {...panel.right} />
        </div>
      </div>
    );
  }

  if (panel.type === "prompt") {
    return (
      <div className={`${box} flex flex-col gap-3`}>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg leading-[22px]">{panel.heading}</h3>
          <div className="-mt-1 -mr-1">
            <CopyButton text={panel.text} />
          </div>
        </div>
        <p className="text-base leading-[22px]">
          <PromptText text={panel.text} />
        </p>
      </div>
    );
  }

  return (
    <div className={box}>
      <BulletList {...panel} />
    </div>
  );
}

function TutorialStepPage({ area, task, tutorial, stepNumber }) {
  const key = `${area.slug}/${task.slug}`;
  const { steps } = tutorial;
  const step = steps[stepNumber - 1];
  const total = steps.length;

  // Remember how far you got, so the overview can offer "Continue".
  // Starting over after finishing resets progress, so the overview
  // goes back to "Start tutorial" / "Continue" instead of "again".
  useEffect(() => {
    if (stepNumber === 1 && getProgress(key).done) resetProgress(key);
    saveProgress(key, { step: stepNumber });
  }, [key, stepNumber]);

  const previousHref =
    stepNumber > 1 ? `${task.href}/step-${stepNumber - 1}` : null;
  const nextHref =
    stepNumber < total
      ? `${task.href}/step-${stepNumber + 1}`
      : `${task.href}/done`;

  return (
    <div className="flex flex-1 flex-col">
      {/* Light blue title band */}
      <div className="flex flex-col gap-6 px-6 py-10 sm:px-10 lg:px-20 lg:py-12">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            ...areaTrail(area),
            { label: task.title, href: task.href },
            { label: `Step ${stepNumber}`, current: true },
          ]}
        />
        <h1 className="text-4xl break-words sm:text-5xl sm:leading-[60px]">
          <SpokenText text={task.title} spoken={task.spoken} />
        </h1>
      </div>

      {/* Light gray content area */}
      <div className="grid flex-1 gap-8 bg-surface px-6 py-10 sm:px-10 lg:grid-cols-[299px_1fr] lg:gap-6 lg:px-20">
        {/* Stepper */}
        <nav aria-label="Tutorial steps" className="lg:self-start">
          <ol className="flex flex-wrap gap-3 lg:flex-col lg:gap-0">
            {steps.map((item, index) => {
              const number = index + 1;
              const isCurrent = number === stepNumber;
              // Like the mockup: steps before this one are done (purple +
              // check), this one is solid purple, later ones are faint
              const isDone = number < stepNumber;
              return (
                <li
                  key={item.title}
                  className="lg:relative lg:pb-8 lg:last:pb-0"
                >
                  {/* Line down to the next circle (desktop, decorative) */}
                  {number < total && (
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 bottom-0 left-[11px] hidden w-0.5 lg:block ${
                        isDone ? "bg-brand" : "bg-brand-line"
                      }`}
                    />
                  )}
                  <a
                    href={`${task.href}/step-${number}`}
                    aria-current={isCurrent ? "step" : undefined}
                    className="group flex items-start gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <span
                      aria-hidden="true"
                      className={`relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-base leading-[18px] font-semibold max-lg:h-9 max-lg:w-9 ${
                        isCurrent || isDone
                          ? "bg-brand text-surface"
                          : "bg-brand-soft text-brand group-hover:bg-brand-line"
                      }`}
                    >
                      {isDone ? (
                        <CheckMark className="h-3.5 w-3.5 stroke-[3]" />
                      ) : (
                        number
                      )}
                    </span>
                    <span className="sr-only text-base leading-[18px] lg:not-sr-only">
                      <span className="block font-semibold group-hover:underline">
                        {item.title}
                      </span>
                      <span className="block">
                        {item.description}
                        {isDone && (
                          <span className="sr-only"> (completed)</span>
                        )}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <p className="text-[17px] leading-[19px]">
              Step {stepNumber} of {total}
            </p>
            <h2 data-focus-heading className="text-2xl leading-8 font-semibold">
              {step.title}
            </h2>
            <p className="text-base leading-[22px]">{step.intro}</p>
          </div>

          <div className="flex flex-col gap-3">
            {step.panels.map((panel, index) => (
              <Panel key={index} panel={panel} />
            ))}
          </div>

          {/* Your task */}
          <section
            aria-labelledby="task-heading"
            className="flex flex-col gap-3 rounded-2xl bg-brand-soft p-6 text-base leading-[18px]"
          >
            <h3 id="task-heading" className="font-bold text-brand uppercase">
              Your task
            </h3>
            <div className="flex flex-col gap-2">
              <p>{step.task}</p>
              {step.remember && (
                <p>
                  <strong className="font-semibold text-brand-deep">
                    Remember:
                  </strong>{" "}
                  {step.remember}
                </p>
              )}
            </div>
          </section>

          <div className="flex flex-wrap justify-between gap-4">
            {previousHref ? (
              <a href={previousHref} className={outlineButton}>
                Previous
              </a>
            ) : (
              <span />
            )}
            <a href={nextHref} className={primaryButton}>
              {stepNumber < total ? "Next" : "Finish Tutorial"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TutorialStepPage;
