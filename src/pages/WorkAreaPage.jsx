import { useMemo } from "react";
import AreaAbout from "../components/AreaAbout.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import CountPill from "../components/CountPill.jsx";
import StageFilter from "../components/StageFilter.jsx";
import SelectPill from "../components/SelectPill.jsx";
import TaskCard from "../components/TaskCard.jsx";
import { useStoredState } from "../lib/storage.js";

// "Newest" and "Shortest" only appear once some tasks have an `updated`
// date or `minutes`, so the menu never offers a sort that does nothing.
const SORT_OPTIONS = [
  { value: "popular", label: "Popular", needs: null },
  { value: "newest", label: "Newest", needs: "updated" },
  { value: "shortest", label: "Shortest", needs: "minutes" },
];

// One page per work area, e.g. /work-areas/ux-ui (Figma: Final - ux-ui).
// Everything on it comes from that area's entry in data/workAreas.js,
// so every area gets this page for free, plus its "About" section from
// data/areaDetails.js.
//
// "Coming soon" areas (no tutorials yet) get the same page without the
// filters: a "Coming soon" pill, the planned tasks, and the About copy,
// so people can learn about the field before its tutorials are ready.
//
// Tasks with a tutorial are listed first as clickable white cards
// ("1 task available"); tasks without one go under "Coming soon" as gray,
// non-clickable cards. The stage, Tool and Sort filters apply to both.
// The count is a live region, so changing a filter announces
// "1 task available, 2 coming soon".
function WorkAreaPage({ area }) {
  const { name, intro, stages = [], tasks, available, details } = area;

  // Start on the first stage (like the mockup); null = show every stage.
  // Filters are kept for this browser tab, so opening a task and coming
  // back shows the same list at the same scroll position.
  const session = { session: true };
  const [stage, setStage] = useStoredState(
    `filters:${area.slug}:stage`,
    stages[0] ?? null,
    session
  );
  const [tool, setTool] = useStoredState(
    `filters:${area.slug}:tool`,
    "all",
    session
  );
  const [sort, setSort] = useStoredState(
    `filters:${area.slug}:sort`,
    "popular",
    session
  );

  // Tool dropdown options come from whatever tools this area's tasks use
  const toolOptions = useMemo(() => {
    const tools = [...new Set(tasks.flatMap((task) => task.tools ?? []))];
    return [
      { value: "all", label: "All" },
      ...tools.map((t) => ({ value: t, label: t })),
    ];
  }, [tasks]);

  const sortOptions = useMemo(
    () =>
      SORT_OPTIONS.filter(
        (option) => !option.needs || tasks.some((task) => task[option.needs])
      ),
    [tasks]
  );

  const visibleTasks = useMemo(() => {
    const filtered = tasks.filter(
      (task) =>
        (!stage || task.stage === stage) &&
        (tool === "all" || task.tools?.includes(tool))
    );
    if (sort === "newest") {
      return [...filtered].sort((a, b) =>
        (b.updated ?? "").localeCompare(a.updated ?? "")
      );
    }
    if (sort === "shortest") {
      return [...filtered].sort(
        (a, b) => (a.minutes ?? Infinity) - (b.minutes ?? Infinity)
      );
    }
    return filtered; // "popular" = the order in workAreas.js
  }, [tasks, stage, tool, sort]);

  const ready = visibleTasks.filter((task) => task.hasTutorial);
  const soon = visibleTasks.filter((task) => !task.hasTutorial);

  return (
    <div className="flex flex-1 flex-col">
      {/* White intro band */}
      <div className="flex flex-col gap-8 bg-white px-6 pt-8 pb-12 sm:px-10 lg:px-20">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "All work areas", href: "/work-areas" },
            { label: name, current: true },
          ]}
        />
        <div className="flex flex-col gap-2">
          {!available && (
            <div>
              <CountPill comingSoon />
            </div>
          )}
          <h1 className="text-4xl break-words sm:text-5xl sm:leading-[60px]">
            {name}
          </h1>
          {intro && (
            <p className="max-w-3xl text-base leading-[22px]">{intro}</p>
          )}
        </div>
      </div>

      {!available && (
        <ComingSoonTasks name={name} tasks={tasks} details={details} />
      )}

      {/* Tasks */}
      {available && (
        <section
          aria-labelledby="tasks-heading"
          className="flex flex-1 flex-col gap-4 px-6 py-6 sm:px-10 lg:px-20"
        >
          <h2 id="tasks-heading" className="sr-only">
            Tasks
          </h2>

          {stages.length > 1 && (
            <StageFilter stages={stages} selected={stage} onSelect={setStage} />
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* aria-live announces the new count when a filter changes */}
            <p
              aria-live="polite"
              className="text-base leading-[18px] font-semibold"
            >
              {ready.length} {ready.length === 1 ? "task" : "tasks"} available
              {soon.length > 0 && (
                <span className="sr-only">, {soon.length} coming soon</span>
              )}
            </p>
            <div className="flex flex-wrap gap-4">
              {toolOptions.length > 1 && (
                <SelectPill
                  label="Tool"
                  value={tool}
                  options={toolOptions}
                  onChange={setTool}
                />
              )}
              {sortOptions.length > 1 && (
                <SelectPill
                  label="Sort"
                  value={sort}
                  options={sortOptions}
                  onChange={setSort}
                />
              )}
            </div>
          </div>

          {/* auto-rows-fr: every task card matches the tallest one */}
          {ready.length > 0 && (
            <ul className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ready.map((task) => (
                <li key={task.slug} className="grid">
                  <TaskCard {...task} />
                </li>
              ))}
            </ul>
          )}

          {soon.length > 0 && (
            <section
              aria-labelledby="soon-heading"
              className="mt-4 flex flex-col gap-2"
            >
              <h3
                id="soon-heading"
                className="flex items-center gap-2.5 text-base leading-[18px] font-semibold"
              >
                <span
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 rounded-full bg-[#8e8e8e]"
                />
                Coming soon
              </h3>
              <ul className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {soon.map((task) => (
                  <li key={task.slug} className="grid">
                    <TaskCard {...task} headingLevel={4} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {visibleTasks.length === 0 && (
            <p className="rounded-xl border border-dashed border-card-line bg-white p-6 text-ink-muted">
              No tutorials for this stage yet. Try another stage or tool.
            </p>
          )}
        </section>
      )}

      {available && details && (
        <div className="px-6 pt-6 pb-12 sm:px-10 lg:px-20">
          <AreaAbout name={name} details={details} />
        </div>
      )}
    </div>
  );
}

// A "coming soon" area: the planned tasks as a simple list, then the About
// copy (if the team has written it)
function ComingSoonTasks({ name, tasks, details }) {
  return (
    <div className="flex flex-1 flex-col gap-8 px-6 py-8 sm:px-10 lg:px-20">
      <section
        aria-labelledby="planned-heading"
        className="flex flex-col gap-3 rounded-2xl bg-muted-surface p-6"
      >
        <h2 id="planned-heading" className="text-xl leading-7 font-semibold">
          Tutorials coming soon
        </h2>
        <p className="text-base leading-[22px]">
          We’re working on {name} tutorials. Here’s what’s planned:
        </p>
        <ul className="flex flex-col gap-2 text-base leading-[22px] text-muted-text">
          {tasks.map((task) => (
            <li key={task.slug} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[#8e8e8e]"
              />
              {task.title}
            </li>
          ))}
        </ul>
        <a
          href="/work-areas"
          className="self-start rounded-sm font-semibold text-brand underline underline-offset-4 hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Browse available tutorials
        </a>
      </section>
      {details && <AreaAbout name={name} details={details} />}
    </div>
  );
}

export default WorkAreaPage;
