import { TUTORIALS } from "./tutorials.js";

// Single source of truth for work areas, their stages, and their tasks.
// The homepage, the All work areas page, and every individual work area
// page read from here, so editing this file updates every list, count,
// and filter automatically.
//
// It's laid out like an outline:  work area -> stages -> tasks
//
// Work area fields:
//   slug         used in the URL: /work-areas/<slug>
//   name         display name
//   description  short line for the homepage card
//   intro        longer paragraph at the top of the area's own page
//   available    true = "Available now" (has its own page); false =
//                "Coming soon" on All work areas, grayed out, no page yet
//   featured     true = shows in the homepage work area cards
//   stages       the filter pills on the area's page, in order, each with
//                its own list of tasks
//
// Task fields (everything except `title` is optional, and the cards only
// show what's filled in):
//   title        task name (must be unique within its work area)
//   spoken       optional screen reader version of the title, for words NVDA
//                mispronounces, e.g. "A/B" is read as "uh B", so
//                spoken: "Generate A-B test ideas" makes it spell the letters
//   tools        AI tools the guide covers, e.g. ["Claude", "ChatGPT"]
//   format       e.g. "Tutorial"
//   minutes      estimated time to complete
//   updated      last updated date, "YYYY-MM-DD"
//
// Every task also gets, automatically (see the bottom of this file):
//   slug         from the title, used in the URL: /work-areas/<area>/<slug>
//   hasTutorial  true when data/tutorials.js has a tutorial for it
//   href         link to its tutorial; only tasks WITH a tutorial get one.
//                The rest show as "Coming soon" and aren't clickable.
//
// TODO (content team): tools / format / minutes / updated are PLACEHOLDERS
// right now (see PLACEHOLDER_DETAILS below) so the Tool and Sort menus and
// the card details have something to show. Add real values to a task here
// and they replace the placeholder for that task.
//
// Within a stage, list tasks most popular first: "Sort: Most popular"
// and the All work areas preview (first 3 tasks) use this order.
//
// TODO (content team): intros for every area except UX/UI.
//
// The tasks below are the 18 from the Final MVP designs (Nov 2026),
// written exactly as they appear there.

const AREAS = [
  // ---- Available now ----
  {
    slug: "ux-ui",
    name: "UX/UI",
    description: "Research, design and test products.",
    intro:
      "Use AI to support your research, design and testing work. Find practical guides, real examples, and hands-on practice for common UX/UI tasks.",
    available: true,
    featured: true,
    stages: [
      {
        name: "Research",
        tasks: [
          {
            title: "Prepare interview questions",
            tools: ["Claude", "ChatGPT", "Copilot"],
            format: "Tutorial",
            minutes: 10,
          },
          { title: "Summarize interview notes" },
          { title: "Analyze open-ended feedback" },
        ],
      },
      { name: "Define", tasks: [] },
      { name: "Ideate", tasks: [] },
      { name: "Design", tasks: [] },
      { name: "Test", tasks: [] },
    ],
  },
  {
    slug: "data-analysis",
    name: "Data Analysis",
    description: "Clean, analyze and visualize data.",
    intro: "",
    available: true,
    featured: true,
    // TODO (team): which stage each task belongs to is a best guess
    stages: [
      { name: "Prepare", tasks: [{ title: "Clean up a spreadsheet" }] },
      { name: "Explore", tasks: [] },
      {
        name: "Analyze",
        tasks: [
          { title: "Explain what the data shows" },
          { title: "Write a formula or query" },
        ],
      },
      { name: "Visualize", tasks: [] },
      { name: "Communicate", tasks: [] },
    ],
  },
  {
    slug: "development",
    name: "Development",
    description: "Write, debug and document code.",
    intro: "",
    available: true,
    featured: true,
    // TODO (team): which stage each task belongs to is a best guess
    stages: [
      {
        name: "Understand",
        tasks: [{ title: "Explain what this code does" }],
      },
      { name: "Build", tasks: [] },
      { name: "Debug", tasks: [] },
      { name: "Improve", tasks: [] },
      {
        name: "Test & Document",
        tasks: [
          { title: "Write unit tests" },
          { title: "Draft a pull request description" },
        ],
      },
    ],
  },

  // ---- Coming soon ----
  // These areas show on All work areas (grayed out) but don't have their
  // own pages yet, so their tasks sit in one list instead of stages.
  {
    slug: "product-management",
    name: "Product Management",
    description: "",
    intro: "",
    available: false,
    featured: false,
    stages: [
      {
        name: "Coming soon",
        tasks: [
          { title: "Draft a PRD" },
          { title: "Summarize User Feedback" },
          { title: "Write User Stories" },
        ],
      },
    ],
  },
  {
    slug: "qa-testing",
    name: "QA/Testing",
    description: "",
    intro: "",
    available: false,
    featured: false,
    stages: [
      {
        name: "Coming soon",
        tasks: [
          { title: "Write test cases" },
          { title: "Summarize a bug report" },
          { title: "Spot gaps in test coverage" },
        ],
      },
    ],
  },
  {
    slug: "marketing",
    name: "Marketing",
    description: "",
    intro: "",
    available: false,
    featured: false,
    stages: [
      {
        name: "Coming soon",
        tasks: [
          { title: "Write email subject lines" },
          { title: "Summarize campaign results" },
          { title: "Draft a campaign brief" },
        ],
      },
    ],
  },
];

// "Prepare interview questions" -> "prepare-interview-questions"
// ("Generate A/B test ideas" -> "generate-a-b-test-ideas")
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// TODO (content team): placeholder card details, rotated across tasks so
// the Tool filter and the Newest / Shortest sorts have something to work
// with. Delete this once real values are filled in above.
const PLACEHOLDER_TOOLS = [
  ["Claude", "ChatGPT", "Copilot"],
  ["ChatGPT", "Claude"],
  ["Copilot", "ChatGPT"],
  ["Claude", "Gemini"],
  ["ChatGPT", "Copilot", "Gemini"],
];
const PLACEHOLDER_MINUTES = [15, 10, 20, 15, 25, 10];
// Placeholder "updated" dates count back from today, so cards always show
// recent ones ("2d") like the designs.
const DAY = 86_400_000;

function placeholderDetails(index) {
  const updated = new Date(Date.now() - (2 + ((index * 3) % 12)) * DAY);
  return {
    tools: PLACEHOLDER_TOOLS[index % PLACEHOLDER_TOOLS.length],
    format: "Tutorial",
    minutes: PLACEHOLDER_MINUTES[index % PLACEHOLDER_MINUTES.length],
    updated: updated.toISOString().slice(0, 10),
  };
}

// The pages work with a flat task list where each task knows its stage,
// so we flatten the outline above once here:
//   stages: [{ name, tasks }]  ->  stages: ["Research", ...]
//                                  tasks:  [{ title, stage: "Research",
//                                             slug, href, ... }, ...]
export const WORK_AREAS = AREAS.map((area) => ({
  ...area,
  stages: area.stages.map((stage) => stage.name),
  tasks: area.stages
    .flatMap((stage) =>
      stage.tasks.map((task) => ({ ...task, stage: stage.name }))
    )
    .map((task, index) => {
      const slug = slugify(task.title);
      const hasTutorial = Boolean(TUTORIALS[`${area.slug}/${slug}`]);
      return {
        ...placeholderDetails(index),
        ...task, // real values win over placeholders
        slug,
        hasTutorial,
        href: hasTutorial ? `/work-areas/${area.slug}/${slug}` : undefined,
      };
    }),
}));

export function getWorkArea(slug) {
  return WORK_AREAS.find((area) => area.slug === slug);
}

export function getTask(area, taskSlug) {
  return area?.tasks.find((task) => task.slug === taskSlug);
}

// Every task with its work area attached, for search and "related" lists
export const ALL_TASKS = WORK_AREAS.flatMap((area) =>
  area.tasks.map((task) => ({ ...task, area }))
);

// Suggested when a search finds nothing ("Closest matches")
export const POPULAR_TASKS = [
  { area: "UX/UI", task: "Prepare interview questions" },
  { area: "UX/UI", task: "Summarize interview notes" },
  { area: "Data Analysis", task: "Clean up a spreadsheet" },
]
  .map(({ area, task }) =>
    ALL_TASKS.find((t) => t.area.name === area && t.title === task)
  )
  .filter(Boolean);
