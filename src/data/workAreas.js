import { AREA_DETAILS } from "./areaDetails.js";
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
//   available    set AUTOMATICALLY (see the bottom of this file): an area
//                is "Available now" (has its own page) as soon as at least
//                one of its tasks has a tutorial in data/tutorials.js.
//                Until then it's "Coming soon": grayed out, but its page
//                still opens, with its About copy and planned tasks.
//                So adding the first Development tutorial is all it takes
//                to open up the Development area.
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
//   updated      optional last updated date, "YYYY-MM-DD". Only add a
//                real one: the card then shows "2d" and a Newest sort appears
//
// Every task also gets, automatically (see the bottom of this file):
//   slug         from the title, used in the URL: /work-areas/<area>/<slug>
//   hasTutorial  true when data/tutorials.js has a tutorial for it
//   href         link to its tutorial; only tasks WITH a tutorial get one.
//                The rest show as "Coming soon" and aren't clickable.
//
// TODO (content team): tools / format / minutes are PLACEHOLDERS
// right now (see PLACEHOLDER_DETAILS below) so the Tool and Sort menus and
// the card details have something to show. Add real values to a task here
// and they replace the placeholder for that task.
//
// Within a stage, list tasks most popular first: "Sort: Most popular"
// and the All work areas preview (first 3 tasks) use this order.
//
//
// The tasks below are the 18 from the Final MVP designs (Nov 2026),
// written exactly as they appear there.

const AREAS = [
  // Areas with real stages (they open up once they have a tutorial)
  {
    slug: "ux-ui",
    name: "UX/UI",
    description: "Research, design and test products.",
    intro:
      "Learn how to design things people can actually use. Start with the basics, try the tools, and see where the skills take you.",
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
    intro:
      "Learn to find answers in data, and to question the ones you’re given. Start with the basics, try the tools, and see where the skills take you.",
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
    intro:
      "Learn how software gets built, and how to build a little yourself. Start with the basics, try the tools, and see where the skills take you.",
    featured: true,
    stages: [
      {
        name: "Understand",
        tasks: [
          {
            title: "Explain what this code does",
            tools: ["Claude", "ChatGPT", "Copilot"],
            format: "Tutorial",
            minutes: 10,
          },
        ],
      },
      { name: "Build", tasks: [] },
      { name: "Debug", tasks: [] },
      { name: "Improve", tasks: [] },
      {
        name: "Test & Document",
        tasks: [
          {
            title: "Write unit tests",
            tools: ["Claude", "ChatGPT", "Copilot"],
            format: "Tutorial",
            minutes: 15,
          },
          {
            title: "Draft a pull request description",
            tools: ["Claude", "ChatGPT", "Copilot"],
            format: "Tutorial",
            minutes: 10,
          },
        ],
      },
    ],
  },

  // Areas without stages yet: their tasks sit in one list for now
  {
    slug: "product-management",
    name: "Product Management",
    description: "",
    intro:
      "Learn how products get decided, planned, and shipped. Start with the basics, try the tools, and see where the skills take you.",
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
    description: "Find, report and prevent bugs.",
    intro:
      "Learn how to find problems before users do. Start with the basics, try the tools, and see where the skills take you.",
    featured: false,
    stages: [
      {
        name: "Plan",
        tasks: [
          {
            title: "Write test cases",
            tools: ["Claude", "ChatGPT", "Copilot"],
            format: "Tutorial",
            minutes: 15,
          },
        ],
      },
      {
        name: "Review",
        tasks: [
          {
            title: "Spot gaps in test coverage",
            tools: ["Claude", "ChatGPT", "Copilot"],
            format: "Tutorial",
            minutes: 15,
          },
        ],
      },
      {
        name: "Report",
        tasks: [
          {
            title: "Summarize a bug report",
            tools: ["Claude", "ChatGPT", "Copilot"],
            format: "Tutorial",
            minutes: 10,
          },
        ],
      },
    ],
  },
  {
    slug: "marketing",
    name: "Marketing",
    description: "",
    intro:
      "Learn how to reach the right people with the right message. Start with the basics, try the tools, and see where the skills take you.",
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
// the Tool filter and the Shortest sort have something to work
// with. Delete this once real values are filled in above.
const PLACEHOLDER_TOOLS = [
  ["Claude", "ChatGPT", "Copilot"],
  ["ChatGPT", "Claude"],
  ["Copilot", "ChatGPT"],
  ["Claude", "Gemini"],
  ["ChatGPT", "Copilot", "Gemini"],
];
const PLACEHOLDER_MINUTES = [15, 10, 20, 15, 25, 10];
// No placeholder "updated" dates: a made-up date would mislead people.

function placeholderDetails(index) {
  return {
    tools: PLACEHOLDER_TOOLS[index % PLACEHOLDER_TOOLS.length],
    format: "Tutorial",
    minutes: PLACEHOLDER_MINUTES[index % PLACEHOLDER_MINUTES.length],
  };
}

// The pages work with a flat task list where each task knows its stage,
// so we flatten the outline above once here:
//   stages: [{ name, tasks }]  ->  stages: ["Research", ...]
//                                  tasks:  [{ title, stage: "Research",
//                                             slug, href, ... }, ...]
export const WORK_AREAS = AREAS.map((area) => {
  const tasks = area.stages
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
    });
  const tutorialCount = tasks.filter((task) => task.hasTutorial).length;
  return {
    ...area,
    stages: area.stages.map((stage) => stage.name),
    tasks,
    tutorialCount,
    available: tutorialCount > 0,
    // "About this area" copy (data/areaDetails.js), if there is any
    details: AREA_DETAILS[area.slug],
  };
});

export function getWorkArea(slug) {
  return WORK_AREAS.find((area) => area.slug === slug);
}

export function getTask(area, taskSlug) {
  return area?.tasks.find((task) => task.slug === taskSlug);
}

// Breadcrumb links between "Home" and a task: All work areas and the
// task's work area
export function areaTrail(area) {
  return [
    { label: "All work areas", href: "/work-areas" },
    { label: area.name, href: `/work-areas/${area.slug}` },
  ];
}

// Where "Explore more tasks" goes after finishing a tutorial
export function areaHref(area) {
  return `/work-areas/${area.slug}`;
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
