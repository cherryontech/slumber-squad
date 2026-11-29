// Full tutorial content, keyed by "<work area slug>/<task slug>".
// A task with an entry here gets the tutorial pages (and is clickable):
//   /work-areas/ux-ui/prepare-interview-questions          overview
//   /work-areas/ux-ui/prepare-interview-questions/step-2   one step
//   /work-areas/ux-ui/prepare-interview-questions/done     finished
// Adding a new tutorial = adding an entry to this file.
//
// Overview fields:
//   level, topic     pills above the title ("Beginner", "UX Research")
//   intro            line under the title in the purple banner
//   howAiCanHelp     section 01
//   beforeYouStart   section 02, cards: { title, text }
//   toolsIntro       section 03 intro line
//   tools            section 03 cards: { name, logo }
//                    logo = an image in the public/ folder, e.g.
//                    "/logos/chatgpt.svg". Until the file is added, the
//                    card shows just the name.
//   prompt           section 04, the copyable prompt ([brackets] = fill in)
//   exampleIntro     section 05 intro line
//   example          section 05, the prompt filled in
//   checklistIntro   section 06 intro line
//   checklist        section 06 items
//
// Step fields (the step pages, and the "Steps" row in the banner):
//   title        step name
//   description  short line under the name in the step list
//   intro        line under the title on the step page
//   panels       the boxes on the step page, in order. Three kinds:
//                { type: "compare", left: List, right: List }
//                  two columns side by side (e.g. "Ask yourself" / "Example")
//                { type: "list", ...List }
//                  one column
//                { type: "prompt", heading, text }
//                  a prompt with a copy button
//                where a List is { heading, intro?, items: [{ label?, text }] }
//   task         the "Your task" box
//   remember     optional "Remember:" line in that box
//
// Copy from the Final MVP designs (Nov 2026). Small fixes from the mockup:
// removed a stray quote mark before the intro, "into an structured script"
// -> "into a structured script", and the On this page menu says
// "See it in action" to match its section heading (mockup: "Example").

const PROMPT =
  "Act as a UX researcher. My goal: [what I want to learn]. Participants: [who they are]. Draft 8 open-ended interview questions about [product/service], grouped by objective. Avoid leading or double-barreled questions, and add one follow-up probe per question.";

export const TUTORIALS = {
  "ux-ui/prepare-interview-questions": {
    level: "Beginner",
    topic: "UX Research",
    intro:
      "Use AI to draft clear, relevant interview questions for UX research, then check them for bias before you use them.",
    howAiCanHelp:
      "AI can turn a research goal into a first draft of interview questions in minutes. It can also flag leading wording, but it can introduce bias too, so review every question. Treat the draft as a starting point, not a script.",
    beforeYouStart: [
      {
        title: "Know your goal",
        text: "Write down what you want to learn in a sentence or two. The clearer the goal, the better the questions.",
      },
      {
        title: "Know your participants",
        text: "Note who you’re talking to and what they do. A few lines of context is enough.",
      },
      {
        title: "Protect your data",
        text: "Leave out names, company details, and anything confidential. If you’re unsure, check your team’s AI policy.",
      },
    ],
    toolsIntro:
      "Any of these can draft questions. Use the one your team already has, with a work account if possible.",
    tools: [
      { name: "ChatGPT", logo: "/logos/chatgpt.svg" },
      { name: "Claude", logo: "/logos/claude.svg" },
      { name: "Copilot", logo: "/logos/copilot.svg" },
    ],
    prompt: PROMPT,
    exampleIntro:
      "Here is the prompt filled in for a meal-planning app, and part of what AI might return. Yours will look different, and that's fine.",
    example:
      "Act as a UX researcher. My goal: understand how busy parents plan weekly meals, so we can decide which features to build first. Participants: parents with kids under 10, 45-minute sessions. Draft 8 open-ended interview questions about our meal-planning app, grouped by objective. Avoid leading or double-barreled questions, and add one follow-up probe per question.",
    checklistIntro:
      "Check each question against this list, then test them with a colleague before your first session.",
    checklist: [
      "Open-ended rather than leading.",
      "Clear and easy to understand.",
      "Relevant to your research objective.",
      "Free from assumptions or bias.",
    ],
    steps: [
      {
        title: "Define your interview goals",
        description: "Decide what you want to learn",
        intro:
          "Before asking AI to generate questions, decide what you want to learn.",
        panels: [
          {
            type: "compare",
            left: {
              heading: "Think about three things:",
              items: [
                { label: "Goal", text: "What do you want to understand?" },
                { label: "Audience", text: "Who are you interviewing?" },
                { label: "Topics", text: "What do you want to explore?" },
              ],
            },
            right: {
              heading: "Example:",
              intro:
                "You want to understand how freelancers manage their monthly expenses.",
              items: [
                { label: "Goal", text: "Understand their budgeting habits." },
                { label: "Audience", text: "Freelancers." },
                {
                  label: "Topics",
                  text: "Expense tracking, budgeting, and financial challenges",
                },
              ],
            },
          },
        ],
        task: "Write down your research goal, target audience, and 2–3 topics.",
      },
      {
        title: "Prepare your AI prompt",
        description: "Create your AI prompt, give context and needed details.",
        intro: "AI needs context to generate useful interview questions.",
        panels: [
          { type: "prompt", heading: "Copy this prompt:", text: PROMPT },
        ],
        task: "Replace the placeholders with your research information and paste the prompt into your preferred AI tool.",
      },
      {
        title: "Generate your questions",
        description: "Run your prompt and review the questions AI generates.",
        intro: "Run your prompt and review the questions AI generates.",
        panels: [
          {
            type: "prompt",
            heading: "Need better results? Ask AI",
            text: "Make these questions more conversational and specific. Keep them open-ended and unbiased.",
          },
        ],
        task: "Generate your questions and save your first draft.",
        remember:
          "AI gives you a starting point, not a finished interview guide.",
      },
      {
        title: "Review your questions",
        description: "Check your questions before using them.",
        intro:
          "AI-generated questions aren't always perfect. Check them before using them.",
        panels: [
          {
            type: "compare",
            left: {
              heading: "Ask yourself:",
              // TODO (UX writer): the first item asks about your goal, not
              // the questions, and the last says "my" where the rest say
              // "they". Kept as written in the mockup.
              items: [
                { text: "What do you want to understand?" },
                { text: "Do they avoid leading participants?" },
                { text: "Are they clear and easy to understand?" },
                { text: "Do they avoid assumptions?" },
                { text: "Are they relevant to my research goal?" },
              ],
            },
            right: {
              heading: "Example:",
              items: [
                {
                  label: "Avoid",
                  text: "“Don't you find budgeting difficult?”",
                },
                {
                  label: "Better",
                  text: "“How would you describe your experience with budgeting?”",
                },
              ],
            },
          },
          {
            type: "prompt",
            heading: "Try this prompt:",
            text: "Review my interview questions. Identify biased, leading, unclear, or repetitive questions and suggest improvements.",
          },
        ],
        task: "Review your questions and make the necessary changes.",
        remember:
          "You are responsible for deciding whether AI's suggestions are appropriate.",
      },
      {
        title: "Refine your interview guide",
        description: "Organize your questions into a structured script.",
        intro:
          "You're almost done! Organize your reviewed questions into a simple interview guide.",
        panels: [
          {
            type: "list",
            heading: "A good interview guide should include:",
            items: [
              { text: "Introduction and participant context." },
              { text: "Questions about current behaviors." },
              { text: "Questions about challenges." },
              { text: "Questions about needs and expectations." },
              { text: "Follow-up questions." },
            ],
          },
          {
            type: "prompt",
            heading: "Try this prompt:",
            text: "Organize my reviewed interview questions into a structured UX interview guide. Group related questions, remove repetition, and improve the flow. Keep the language conversational and unbiased.",
          },
        ],
        task: "Generate your final interview guide and review it before using it.",
      },
    ],
  },
};

// "Get started with AI at work" (/basics), behind "Start with the basics"
// on the homepage. TODO (UX writer): DRAFT copy, written to get the page
// working. Please review and rewrite in GroundWork's voice.
const BASICS_PROMPT =
  "I work as a [your role]. Help me [a small task, like writing a follow-up email]. Ask me up to 3 questions first if you need more details.";

TUTORIALS["basics/intro"] = {
  level: "Beginner",
  topic: "AI basics",
  intro:
    "New to AI tools? Learn what they're good at, write your first prompt, and check what you get back before you use it.",
  howAiCanHelp:
    "AI chat tools like ChatGPT, Claude and Copilot can draft, summarize, explain and brainstorm in seconds. They're great for first drafts and for getting unstuck. But they can be confidently wrong, they don't know your workplace, and they shouldn't see private information. This tutorial shows you how to get useful results and stay in charge.",
  beforeYouStart: [
    {
      title: "Pick a tool",
      text: "If your workplace provides an AI tool, use that one. Otherwise, a free account with any tool below works.",
    },
    {
      title: "Pick a small task",
      text: "Think of something low-stakes from your week, like an email, meeting notes, or a to-do list.",
    },
    {
      title: "Protect your data",
      text: "Leave out names, company details, and anything confidential. If you’re unsure, check your team’s AI policy.",
    },
  ],
  toolsIntro:
    "Any of these works for this tutorial. If your workplace provides one, start there.",
  tools: [
    { name: "ChatGPT", logo: "/logos/chatgpt.svg" },
    { name: "Claude", logo: "/logos/claude.svg" },
    { name: "Copilot", logo: "/logos/copilot.svg" },
  ],
  prompt: BASICS_PROMPT,
  exampleIntro:
    "Here's the prompt filled in by a project coordinator. Yours will look different, and that's fine.",
  example:
    "I work as a project coordinator. Help me write a polite follow-up email to a vendor whose delivery is a week late. Ask me up to 3 questions first if you need more details.",
  checklistIntro:
    "Before you use anything AI gives you, check it against this list.",
  checklist: [
    "Facts, names and numbers are correct.",
    "It sounds like you.",
    "Nothing private went into the prompt.",
    "You'd be comfortable putting your name on it.",
  ],
  steps: [
    {
      title: "Know what AI is good at",
      description: "Learn where AI helps and where to be careful.",
      intro:
        "AI chat tools write by predicting likely words from patterns. That makes them great at some jobs and risky at others.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Good at:",
            items: [
              { label: "Drafting", text: "Emails, outlines, first versions." },
              { label: "Summarizing", text: "Long notes or documents." },
              {
                label: "Explaining",
                text: "New terms and ideas, in plain words.",
              },
              { label: "Brainstorming", text: "Ideas, names, questions." },
            ],
          },
          right: {
            heading: "Be careful with:",
            items: [
              {
                label: "Facts and numbers",
                text: "It can make things up and still sound sure.",
              },
              { label: "Recent news", text: "It may not know about it." },
              { label: "Private data", text: "Don’t paste it in." },
              { label: "Final decisions", text: "You’re still the expert." },
            ],
          },
        },
      ],
      task: "Pick one small task from your week that fits the “Good at” list.",
    },
    {
      title: "Write your first prompt",
      description: "Tell AI who you are, what you need, and why.",
      intro:
        "A prompt is just what you type to the AI. A good one gives it a role, a task, and some context.",
      panels: [
        {
          type: "list",
          heading: "A good prompt has:",
          items: [
            { label: "Role", text: "Who you are, or who AI should act as." },
            { label: "Task", text: "What you want, as specific as you can." },
            {
              label: "Context",
              text: "Details that matter: who it's for, tone, length.",
            },
          ],
        },
        { type: "prompt", heading: "Copy this prompt:", text: BASICS_PROMPT },
      ],
      task: "Replace the highlighted parts with your own details, then paste the prompt into your AI tool.",
    },
    {
      title: "Have a conversation",
      description: "Ask follow-ups to make the answer better.",
      intro:
        "The first answer is rarely the best one. Reply the way you would to a coworker.",
      panels: [
        {
          type: "prompt",
          heading: "Try a follow-up:",
          text: "Make this shorter and friendlier. Keep the main point.",
        },
        {
          type: "list",
          heading: "More follow-ups to try:",
          items: [
            { text: "“Give me 3 different versions.”" },
            { text: "“Explain that in simpler words.”" },
            { text: "“What did you assume that I should check?”" },
          ],
        },
      ],
      task: "Ask at least one follow-up and compare the two answers.",
      remember: "You can always ask AI to try again.",
    },
    {
      title: "Check the result",
      description: "Review it before you use it.",
      intro:
        "AI can sound confident and still be wrong. Always check its work before you use it.",
      panels: [
        {
          type: "list",
          heading: "Ask yourself:",
          items: [
            { text: "Are the facts, names and numbers right?" },
            { text: "Does it sound like me?" },
            { text: "Is anything missing or made up?" },
            { text: "Would I put my name on this?" },
          ],
        },
        {
          type: "prompt",
          heading: "Ask AI to check itself:",
          text: "Which parts of your answer are you least sure about? What should I double-check?",
        },
      ],
      task: "Check your result against the list and fix anything that’s off.",
      remember: "You’re responsible for what you send, not the AI.",
    },
    {
      title: "Use it safely at work",
      description: "Protect your data and follow your team's rules.",
      intro:
        "You're almost done! A few habits keep you and your workplace safe.",
      panels: [
        {
          type: "list",
          heading: "Good habits:",
          items: [
            { text: "Leave out names, passwords, and confidential details." },
            { text: "Check your workplace's AI policy, or ask your manager." },
            { text: "Be open about using AI when it matters." },
            { text: "Save prompts that work well so you can reuse them." },
          ],
        },
      ],
      task: "Find out whether your workplace has an AI policy. Then try a GroundWork tutorial for your field.",
    },
  ],
};

export function getTutorial(areaSlug, taskSlug) {
  return TUTORIALS[`${areaSlug}/${taskSlug}`];
}
