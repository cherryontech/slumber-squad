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

// ---- Development tutorials ----
// TODO (UX writer): DRAFT copy, written with Michelle. Please review and
// rewrite in GroundWork's voice. Code in the examples was checked by hand.

const PROTECT_CODE = {
  title: "Protect your code",
  text: "Never paste passwords or API keys. Check that your team allows AI tools with your company's code.",
};

const AI_TOOLS = [
  { name: "ChatGPT", logo: "/logos/chatgpt.svg" },
  { name: "Claude", logo: "/logos/claude.svg" },
  { name: "Copilot", logo: "/logos/copilot.svg" },
];

const EXPLAIN_PROMPT =
  "Act as a senior [programming language] developer. Explain what this code does, step by step, in plain language for someone with [your experience level]. Then list anything that looks confusing or risky. Here's the code: [paste your code]";

TUTORIALS["development/explain-what-this-code-does"] = {
  level: "Beginner",
  topic: "Reading code",
  intro:
    "Use AI to get a plain-language walkthrough of unfamiliar code, then check its explanation against the code itself.",
  howAiCanHelp:
    "AI can walk through a function line by line, name the patterns it uses, and point out parts worth a closer look. It's like a patient senior developer who never minds a basic question. But AI can't run your code, so it can misread it, and it doesn't know the rest of your project unless you show it. Use its explanation as a guide, then confirm it.",
  beforeYouStart: [
    {
      title: "Pick a small piece",
      text: "One function, or a file under about 100 lines, works best.",
    },
    {
      title: "Know the context",
      text: "Note the language, the framework, and what the code is used for.",
    },
    PROTECT_CODE,
  ],
  toolsIntro:
    "Any of these can explain code. Copilot also works right inside VS Code.",
  tools: AI_TOOLS,
  prompt: EXPLAIN_PROMPT,
  exampleIntro:
    "Here's the prompt filled in by a junior developer reading a React component. Yours will look different, and that's fine.",
  example:
    "Act as a senior JavaScript developer. Explain what this code does, step by step, in plain language for someone with 6 months of React experience. Then list anything that looks confusing or risky. Here's the code: useEffect(() => { const id = setInterval(fetchData, 5000); return () => clearInterval(id); }, []);",
  checklistIntro: "Before you move on, check that:",
  checklist: [
    "You can explain the code in your own words.",
    "The explanation matches what the code does when you run it.",
    "You know what each unfamiliar function or term means.",
    "You noted anything that needs a closer look.",
  ],
  steps: [
    {
      title: "Choose the code",
      description: "Pick a small, focused piece of code.",
      intro:
        "Start small. AI explains one function much better than a whole project.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Good choices:",
            items: [
              { text: "A single function or component." },
              { text: "A file under about 100 lines." },
              { text: "Code you need to change soon." },
            ],
          },
          right: {
            heading: "Leave out:",
            items: [
              {
                label: "Passwords and API keys",
                text: "Swap them for placeholders like API_KEY.",
              },
              {
                label: "Private company code",
                text: "Unless your workplace allows it.",
              },
              { label: "Huge files", text: "Split them into smaller pieces." },
            ],
          },
        },
      ],
      task: "Pick one function or short file and copy it.",
    },
    {
      title: "Ask for an explanation",
      description: "Give AI the context and your code.",
      intro:
        "Tell AI the language and how much you already know, so the explanation fits you.",
      panels: [
        { type: "prompt", heading: "Copy this prompt:", text: EXPLAIN_PROMPT },
      ],
      task: "Replace the highlighted parts, paste in your code, and run the prompt.",
    },
    {
      title: "Dig into the details",
      description: "Ask follow-ups about anything unclear.",
      intro:
        "The first explanation is a starting point. Ask about the parts that still feel fuzzy.",
      panels: [
        {
          type: "list",
          heading: "Follow-ups to try:",
          items: [
            { text: "“Why might someone write it this way?”" },
            { text: "“What would break if I removed this line?”" },
            { text: "“What does this function return if the input is empty?”" },
          ],
        },
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "Explain this code again as a numbered list of steps, then show me a simple example of what goes in and what comes out.",
        },
      ],
      task: "Ask at least two follow-ups about the parts you understand least.",
      remember: "There are no silly questions here. That's what this is for.",
    },
    {
      title: "Check the explanation",
      description: "Confirm AI got it right.",
      intro:
        "AI can't run your code, so it can be confidently wrong. Check its explanation against the real thing.",
      panels: [
        {
          type: "list",
          heading: "Ways to check:",
          items: [
            { text: "Run the code, or step through it with a debugger." },
            {
              text: "Add a console.log (or print) and see if the output matches.",
            },
            { text: "Look up unfamiliar functions in the official docs." },
            { text: "Ask a teammate if something still doesn't add up." },
          ],
        },
      ],
      task: "Check at least one thing AI told you by running or tracing the code.",
      remember: "If AI and the code disagree, the code wins.",
    },
    {
      title: "Write it down",
      description: "Save what you learned for next time.",
      intro:
        "You're almost done! Turn what you learned into a code comment or a note, so the next person doesn't start from zero.",
      panels: [
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "Write a short comment for the top of this function that explains what it does and why, in 2 or 3 sentences.",
        },
      ],
      task: "Add a comment or note in your own words, keeping only what you confirmed is true.",
    },
  ],
};

const TESTS_PROMPT =
  "I'm using [testing framework]. Write unit tests for this function. Cover the normal case, edge cases, and invalid input. Use test names that describe the expected behavior. Here's the function: [paste your function]";

TUTORIALS["development/write-unit-tests"] = {
  level: "Intermediate",
  topic: "Testing",
  intro:
    "Use AI to draft unit tests for a function, including the edge cases, then run and review every test yourself.",
  howAiCanHelp:
    "AI can suggest test cases you might not think of, like empty input, very large values, and error paths, and write them in your testing framework. That saves time on the repetitive parts. But AI-written tests can pass for the wrong reasons, test the wrong thing, or just repeat what the code already does. Every test still needs you to run it and read it.",
  beforeYouStart: [
    {
      title: "Know your test setup",
      text: "Note your testing framework (like Jest, Vitest, or pytest) and the command that runs your tests.",
    },
    {
      title: "Pick one function",
      text: "A small function with clear inputs and outputs is the easiest place to start.",
    },
    PROTECT_CODE,
  ],
  toolsIntro:
    "Any of these can write tests. Copilot can also suggest tests inside VS Code.",
  tools: AI_TOOLS,
  prompt: TESTS_PROMPT,
  exampleIntro:
    "Here's the prompt filled in for a small price-formatting function. Yours will look different, and that's fine.",
  example:
    "I'm using Vitest. Write unit tests for this function. Cover the normal case, edge cases, and invalid input. Use test names that describe the expected behavior. Here's the function: function formatPrice(cents) { return \"$\" + (cents / 100).toFixed(2); }",
  checklistIntro: "Before you commit your tests, check that:",
  checklist: [
    "Every test runs and passes for the right reason.",
    "Edge cases and errors are covered, not just the normal case.",
    "Each test name says what should happen.",
    "The tests fail when you break the code on purpose.",
  ],
  steps: [
    {
      title: "Decide what to test",
      description: "List what your function should do.",
      intro: "Before asking AI, decide what “working” means for your function.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Ask yourself:",
            items: [
              { text: "What goes in, and what should come out?" },
              { text: "What happens with empty or missing input?" },
              { text: "What are the biggest and smallest values?" },
              { text: "What should happen when something goes wrong?" },
            ],
          },
          right: {
            heading: "Example:",
            intro: "A function that turns cents into a price:",
            items: [
              { label: "Normal", text: "1999 becomes “$19.99”." },
              { label: "Edge", text: "0 becomes “$0.00”." },
              {
                label: "Invalid",
                text: "“abc” should throw an error or return a clear message.",
              },
            ],
          },
        },
      ],
      task: "Write down 3 to 5 things your function should do.",
    },
    {
      title: "Prepare your prompt",
      description: "Tell AI your framework and paste the function.",
      intro:
        "AI writes better tests when it knows your tools and what to cover.",
      panels: [
        { type: "prompt", heading: "Copy this prompt:", text: TESTS_PROMPT },
      ],
      task: "Replace the highlighted parts, add your list from step 1 if you like, and run the prompt.",
    },
    {
      title: "Run the tests",
      description: "Add them to your project and run them.",
      intro:
        "Paste the tests into a test file next to your function, then run your test command.",
      panels: [
        {
          type: "list",
          heading: "If a test fails:",
          items: [
            { text: "Read the error first. Is the test wrong, or the code?" },
            { text: "Check that imports and file paths match your project." },
            { text: "Paste the error back to AI and ask what went wrong." },
          ],
        },
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "This test failed with the error below. Is the test wrong, or is my function wrong? Explain why. [paste the error]",
        },
      ],
      task: "Get the tests running, and note any that fail and why.",
      remember:
        "A failing test isn't always bad news. It may have found a real bug.",
    },
    {
      title: "Review the tests",
      description: "Make sure each test checks the right thing.",
      intro:
        "A test that always passes is worse than no test, because it makes you feel safe when you're not.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Ask yourself:",
            items: [
              { text: "Does each test check what the function does, not how?" },
              { text: "Would the test fail if the function were broken?" },
              { text: "Is anything tested twice?" },
              { text: "Is anything important missing?" },
            ],
          },
          right: {
            heading: "Try this check:",
            items: [
              {
                text: "Break the function on purpose (for example, divide by 10 instead of 100).",
              },
              { text: "Run the tests again." },
              {
                text: "At least one test should fail. If none do, the tests aren't checking enough.",
              },
            ],
          },
        },
      ],
      task: "Break your function on purpose, confirm the tests catch it, then undo the change.",
      remember: "You're responsible for what your tests actually prove.",
    },
    {
      title: "Fill the gaps",
      description: "Ask what's missing, then commit.",
      intro:
        "You're almost done! Look for anything your tests still don't cover.",
      panels: [
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "Here are my tests. What important cases are still missing? Suggest up to 3 more tests and explain why each one matters. [paste your tests]",
        },
      ],
      task: "Add any missing tests that matter, make sure they all pass, and commit them.",
    },
  ],
};

const PR_PROMPT =
  "Write a pull request description for these changes. Use these sections: Summary, Why, What changed, How to test. Keep it short and clear for a reviewer who hasn't seen this work. Changes: [paste your commit messages or a summary of your changes]";

TUTORIALS["development/draft-a-pull-request-description"] = {
  level: "Beginner",
  topic: "Code review",
  intro:
    "Use AI to turn your changes into a clear pull request description that helps reviewers understand and test your work.",
  howAiCanHelp:
    "AI can turn a list of changes into a structured description: what changed, why, and how to test it. That's a big help at the end of a long task. But AI only knows what you give it. It can't know why you made a choice, and it may describe changes you didn't make. You add the reasons and check every line.",
  beforeYouStart: [
    {
      title: "Gather your changes",
      text: "Have your commit messages or a short summary of what you changed ready.",
    },
    {
      title: "Know your template",
      text: "If your team has a PR template, keep it open so AI can follow it.",
    },
    PROTECT_CODE,
  ],
  toolsIntro:
    "Any of these can draft a PR description. GitHub Copilot can also draft one right on the pull request page.",
  tools: AI_TOOLS,
  prompt: PR_PROMPT,
  exampleIntro:
    "Here's the prompt filled in for a small feature. Yours will look different, and that's fine.",
  example:
    "Write a pull request description for these changes. Use these sections: Summary, Why, What changed, How to test. Keep it short and clear for a reviewer who hasn't seen this work. Changes: Added a dark mode toggle to the header. Saved the choice in localStorage. Set the theme before the page loads so there's no white flash.",
  checklistIntro: "Before you open the pull request, check that:",
  checklist: [
    "Every change listed actually happened.",
    "It explains why, not just what.",
    "A reviewer could test it from the steps alone.",
    "It links the issue or ticket, if there is one.",
  ],
  steps: [
    {
      title: "Gather your changes",
      description: "Collect what you changed and why.",
      intro:
        "AI can only describe what you give it, so start with a clear list.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Where to find them:",
            items: [
              { label: "Your commits", text: "git log --oneline main..HEAD" },
              { label: "Changed files", text: "git diff --stat main" },
              {
                label: "Your notes",
                text: "Anything you wrote down while working.",
              },
            ],
          },
          right: {
            heading: "Also note:",
            items: [
              { text: "Why you made the change." },
              { text: "Anything you decided not to do." },
              { text: "Anything reviewers should look at closely." },
            ],
          },
        },
      ],
      task: "Write a short list of your changes and the reasons behind them.",
    },
    {
      title: "Prepare your prompt",
      description: "Give AI your changes and the sections you want.",
      intro:
        "Telling AI the sections you want gives you a description that's easy to skim.",
      panels: [
        { type: "prompt", heading: "Copy this prompt:", text: PR_PROMPT },
      ],
      task: "Replace the highlighted part with your changes and run the prompt. If your team has a PR template, paste it in too.",
    },
    {
      title: "Add what AI can't know",
      description: "Fill in the why and the testing steps.",
      intro:
        "AI doesn't know your reasons or how your app runs. Those parts are up to you.",
      panels: [
        {
          type: "list",
          heading: "Add or fix:",
          items: [
            { text: "Why you chose this approach." },
            {
              text: "Exact steps to test it, including keyboard and screen reader checks if the page changed.",
            },
            { text: "Screenshots or a short video for visual changes." },
            { text: "A link to the issue, like “Closes #12”." },
          ],
        },
      ],
      task: "Add your reasons, testing steps, and any links.",
      remember: "The most useful part of a PR description is usually the why.",
    },
    {
      title: "Check every line",
      description: "Make sure it matches what you changed.",
      intro:
        "AI sometimes lists changes you didn't make, or makes small changes sound bigger than they are.",
      panels: [
        {
          type: "list",
          heading: "Ask yourself:",
          items: [
            { text: "Did every change listed actually happen?" },
            { text: "Is anything important missing?" },
            { text: "Could someone test it from these steps alone?" },
            { text: "Can a reviewer read it in about a minute?" },
          ],
        },
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "Make this PR description shorter and clearer. Keep the testing steps, and remove anything that repeats.",
        },
      ],
      task: "Read the description next to your changes and fix anything that doesn't match.",
      remember: "Your name is on the pull request, not the AI's.",
    },
    {
      title: "Open the pull request",
      description: "Post it and make reviewing easy.",
      intro:
        "You're almost done! Open the pull request and help your reviewer help you.",
      panels: [
        {
          type: "list",
          heading: "Before you click Create:",
          items: [
            { text: "Give it a clear title, like “Add dark mode toggle”." },
            { text: "Request a reviewer." },
            { text: "Check that the tests or deploy preview pass." },
            { text: "Reply to review comments with what you changed." },
          ],
        },
      ],
      task: "Open your pull request with the description and request a review.",
    },
  ],
};

export function getTutorial(areaSlug, taskSlug) {
  return TUTORIALS[`${areaSlug}/${taskSlug}`];
}
