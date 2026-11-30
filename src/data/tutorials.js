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

// ---- QA/Testing tutorials ----
// TODO (UX writer): DRAFT copy. Please review and rewrite in GroundWork's
// voice.

const PROTECT_PRODUCT = {
  title: "Protect your data",
  text: "Leave out customer names, real account details, passwords, and anything confidential. Use made-up test data instead.",
};

const CASES_PROMPT =
  "Act as a QA tester. Write test cases for this feature: [describe the feature and its rules]. Include the normal path, edge cases, error cases, and accessibility checks for keyboard and screen reader users. Format each one as: title, steps, expected result.";

TUTORIALS["qa-testing/write-test-cases"] = {
  level: "Beginner",
  topic: "Test planning",
  intro:
    "Use AI to draft test cases for a feature, including the edge cases and accessibility checks that are easy to forget, then make them your own.",
  howAiCanHelp:
    "AI can turn a short description of a feature into a long list of test cases in seconds, including odd inputs and error paths you might not think of. That's a fast way to start a test plan. But AI doesn't know your product's real rules, so it can invent expected results that are wrong. Treat its list as a first draft and check every case against how the feature should actually work.",
  beforeYouStart: [
    {
      title: "Know the feature",
      text: "Have the requirements, design, or user story handy, so you know what “working” means.",
    },
    {
      title: "Know who uses it",
      text: "Think about different people: someone in a hurry, someone on a phone, someone using a keyboard or a screen reader.",
    },
    PROTECT_PRODUCT,
  ],
  toolsIntro:
    "Any of these can draft test cases. Use the one your team already has.",
  tools: AI_TOOLS,
  prompt: CASES_PROMPT,
  exampleIntro:
    "Here's the prompt filled in for a sign-up form. Yours will look different, and that's fine.",
  example:
    "Act as a QA tester. Write test cases for this feature: a sign-up form with name, email, and password fields. Email must be valid and not already used. Password must be at least 8 characters. Include the normal path, edge cases, error cases, and accessibility checks for keyboard and screen reader users. Format each one as: title, steps, expected result.",
  checklistIntro: "Before you run your tests, check that:",
  checklist: [
    "Each case has steps a new tester could follow.",
    "Each case has one specific expected result.",
    "Errors and edge cases are covered, not just the normal path.",
    "Keyboard and screen reader checks are included.",
  ],
  steps: [
    {
      title: "Understand the feature",
      description: "Write down what it does and its rules.",
      intro:
        "You can't test something until you know what it's supposed to do.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Ask yourself:",
            items: [
              { text: "What should the feature let people do?" },
              { text: "What are its rules, like required fields or limits?" },
              { text: "Who uses it, and on what devices?" },
              { text: "What could go wrong?" },
            ],
          },
          right: {
            heading: "Example:",
            intro: "A sign-up form:",
            items: [
              { label: "Goal", text: "Create an account." },
              {
                label: "Rules",
                text: "Valid email, not already used. Password 8+ characters.",
              },
              {
                label: "Risks",
                text: "Typos, duplicate accounts, unclear error messages.",
              },
            ],
          },
        },
      ],
      task: "Write 2 or 3 sentences describing your feature and its rules.",
    },
    {
      title: "Prepare your prompt",
      description: "Give AI the feature and the format you want.",
      intro:
        "Asking for a set format (title, steps, expected result) gives you test cases you can use right away.",
      panels: [
        { type: "prompt", heading: "Copy this prompt:", text: CASES_PROMPT },
      ],
      task: "Replace the highlighted part with your description from step 1 and run the prompt.",
    },
    {
      title: "Review the test cases",
      description: "Check each one against the real rules.",
      intro:
        "AI-written test cases are often vague, or expect the wrong result. Read every one.",
      panels: [
        {
          type: "list",
          heading: "A good test case has:",
          items: [
            { text: "A short title that says what's being tested." },
            { text: "Steps a new tester could follow without asking." },
            { text: "One specific expected result." },
            { text: "Test data to use, like a sample email." },
          ],
        },
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "Rewrite these test cases so each has exactly one expected result, and steps a new tester could follow without asking questions.",
        },
      ],
      task: "Fix or remove any case with vague steps or a wrong expected result.",
      remember:
        "AI doesn't know your product's real rules. Check every expected result against the requirements.",
    },
    {
      title: "Add what's missing",
      description: "Cover the cases AI often skips.",
      intro: "Some of the most important tests are the easiest to forget.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Often missed:",
            items: [
              { text: "Empty fields and very long inputs." },
              { text: "Using only a keyboard (Tab, Enter, Escape)." },
              { text: "Error messages read out by a screen reader." },
              { text: "Small phone screens and 200% zoom." },
            ],
          },
          right: {
            heading: "Example:",
            items: [
              {
                label: "Keyboard",
                text: "Tab to every field and submit with Enter.",
              },
              {
                label: "Screen reader",
                text: "The password error is read out when it appears.",
              },
              {
                label: "Long input",
                text: "A 200-character name doesn't break the layout.",
              },
            ],
          },
        },
      ],
      task: "Add at least 2 test cases from the “Often missed” list.",
    },
    {
      title: "Prioritize and run",
      description: "Test the riskiest things first.",
      intro:
        "You're almost done! You won't always have time to run everything, so start with what matters most.",
      panels: [
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "Sort these test cases into high, medium, and low priority based on the risk to users, and explain each choice in one sentence.",
        },
        {
          type: "list",
          heading: "As you run them:",
          items: [
            { text: "Run the high-priority cases first." },
            { text: "Mark each one passed, failed, or blocked." },
            { text: "Write a bug report for anything that fails." },
          ],
        },
      ],
      task: "Run your high-priority test cases and record the results.",
    },
  ],
};

const BUG_PROMPT =
  "Turn these notes into a clear bug report. Use these sections: Title, Steps to reproduce, Expected result, Actual result, Environment (browser, device, assistive tech), Severity. If something is missing, list it as a question instead of guessing. Notes: [paste your notes]";

TUTORIALS["qa-testing/summarize-a-bug-report"] = {
  level: "Beginner",
  topic: "Bug reporting",
  intro:
    "Use AI to turn messy notes into a clear bug report that a developer can reproduce and fix.",
  howAiCanHelp:
    "Bugs often get reported as quick notes or chat messages. AI can sort those notes into a clear, consistent report and point out what's missing, like the browser or the exact steps. But it can't know what really happened, and it may fill gaps with guesses. You confirm every detail before the report goes to a developer.",
  beforeYouStart: [
    {
      title: "Try it again",
      text: "If you can, repeat what you did to see whether the bug happens every time.",
    },
    {
      title: "Know your template",
      text: "If your team has a bug report template, keep it open so the report matches.",
    },
    PROTECT_PRODUCT,
  ],
  toolsIntro:
    "Any of these can tidy up a bug report. Use the one your team already has.",
  tools: AI_TOOLS,
  prompt: BUG_PROMPT,
  exampleIntro:
    "Here's the prompt filled in with quick notes from a test session. Yours will look different, and that's fine.",
  example:
    "Turn these notes into a clear bug report. Use these sections: Title, Steps to reproduce, Expected result, Actual result, Environment (browser, device, assistive tech), Severity. If something is missing, list it as a question instead of guessing. Notes: on the search page, typing then pressing enter in Edge with NVDA does nothing. Works in Chrome. Tried twice. Clicking the Search button works.",
  checklistIntro: "Before you file the report, check that:",
  checklist: [
    "Someone else could reproduce the bug from the steps alone.",
    "Expected and actual results are clearly different.",
    "The browser, device, and any assistive tech are listed.",
    "There's no personal or confidential information in it.",
  ],
  steps: [
    {
      title: "Gather what happened",
      description: "Write down what you did and what you saw.",
      intro:
        "Rough notes are fine. AI will help with the format, but the facts have to come from you.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Write down:",
            items: [
              { label: "What you did", text: "Each step, in order." },
              {
                label: "What you expected",
                text: "What should have happened.",
              },
              { label: "What happened", text: "What you actually saw." },
              {
                label: "Where",
                text: "Browser, device, and any assistive tech.",
              },
            ],
          },
          right: {
            heading: "Also grab:",
            items: [
              { text: "A screenshot or short screen recording." },
              { text: "The exact wording of any error message." },
              { text: "How often it happens." },
            ],
          },
        },
      ],
      task: "Write quick notes about the bug, even if they're messy.",
    },
    {
      title: "Prepare your prompt",
      description: "Give AI your notes and the sections you want.",
      intro:
        "Asking AI to list questions instead of guessing keeps made-up details out of your report.",
      panels: [
        { type: "prompt", heading: "Copy this prompt:", text: BUG_PROMPT },
      ],
      task: "Replace the highlighted part with your notes and run the prompt.",
    },
    {
      title: "Fill in the gaps",
      description: "Answer AI's questions yourself.",
      intro:
        "AI will point out what's missing. Find the real answers instead of letting it guess.",
      panels: [
        {
          type: "list",
          heading: "Common questions:",
          items: [
            { text: "Does it happen every time?" },
            { text: "Does it happen in another browser or device?" },
            { text: "Did it start after a recent change?" },
            { text: "Who is affected?" },
          ],
        },
      ],
      task: "Answer the questions AI listed and add the answers to your report.",
      remember: "Never let AI invent steps you didn't take.",
    },
    {
      title: "Set the severity",
      description: "Decide how serious the bug is.",
      intro:
        "Severity helps the team decide what to fix first. AI can suggest one, but you know the impact best.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Severity levels:",
            items: [
              {
                label: "Critical",
                text: "Blocks a main task for everyone, or for anyone using assistive tech.",
              },
              {
                label: "High",
                text: "Breaks a feature, with no easy workaround.",
              },
              {
                label: "Medium",
                text: "Something's wrong, but there's a workaround.",
              },
              { label: "Low", text: "Cosmetic, like a typo or spacing." },
            ],
          },
          right: {
            heading: "Ask yourself:",
            items: [
              { text: "Who can't do what?" },
              { text: "Is there a workaround?" },
              { text: "How many people could run into it?" },
            ],
          },
        },
      ],
      task: "Choose a severity and add one sentence explaining why.",
      remember:
        "A bug that blocks screen reader users isn't low severity just because few people reported it.",
    },
    {
      title: "File the report",
      description: "Give it a clear title and send it.",
      intro:
        "You're almost done! A clear title helps the right person find and fix the bug faster.",
      panels: [
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "Write 3 short, specific titles for this bug report that say what's broken and where.",
        },
        {
          type: "list",
          heading: "Before you file it:",
          items: [
            { text: "Search for an existing report of the same bug." },
            { text: "Add labels, like “accessibility”." },
            { text: "Attach your screenshot or recording." },
          ],
        },
      ],
      task: "File your bug report in your team's tracker.",
    },
  ],
};

const GAPS_PROMPT =
  "Act as a senior QA engineer. Here's a feature and the tests we already have. List important scenarios we're not testing yet, grouped by risk (high, medium, low), and explain why each one matters. Feature: [describe the feature]. Current tests: [paste your list of tests]";

TUTORIALS["qa-testing/spot-gaps-in-test-coverage"] = {
  level: "Intermediate",
  topic: "Test strategy",
  intro:
    "Use AI to review your existing tests, find what's missing, and decide which gaps are worth closing.",
  howAiCanHelp:
    "It's hard to see what you're not testing. AI can look at a feature and your current tests and suggest scenarios you've missed, grouped by risk. It's a fast second opinion. But it doesn't know your users, your history of bugs, or what your team has time for. It will suggest things that don't apply. Your job is to decide which gaps matter.",
  beforeYouStart: [
    {
      title: "Gather your tests",
      text: "Have a list of your current test cases, or the names of your automated tests.",
    },
    {
      title: "Know the history",
      text: "Look at past bug reports for this feature. Old bugs often point to new gaps.",
    },
    PROTECT_PRODUCT,
  ],
  toolsIntro:
    "Any of these can review test coverage. Use the one your team already has.",
  tools: AI_TOOLS,
  prompt: GAPS_PROMPT,
  exampleIntro:
    "Here's the prompt filled in for a password reset flow. Yours will look different, and that's fine.",
  example:
    "Act as a senior QA engineer. Here's a feature and the tests we already have. List important scenarios we're not testing yet, grouped by risk (high, medium, low), and explain why each one matters. Feature: a password reset flow. The user enters their email, gets a link, and sets a new password. Current tests: a valid email sends a link; the new password saves; the user can log in with the new password.",
  checklistIntro: "Before you share your plan, check that:",
  checklist: [
    "You know which risks matter most for your users.",
    "Every gap you kept could really happen in your product.",
    "High-risk gaps have a test, or a plan for one.",
    "You wrote down what you chose not to test, and why.",
  ],
  steps: [
    {
      title: "List what's covered",
      description: "Collect your current tests.",
      intro:
        "To find gaps, you first need a clear picture of what's already tested.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Gather:",
            items: [
              { text: "Your test cases or test file names." },
              { text: "Past bug reports for this feature." },
              { text: "Notes on what changed recently." },
            ],
          },
          right: {
            heading: "Example:",
            intro: "Password reset, current tests:",
            items: [
              { text: "A valid email sends a link." },
              { text: "The new password saves." },
              { text: "The user can log in with the new password." },
            ],
          },
        },
      ],
      task: "Write a short list of what your tests already cover.",
    },
    {
      title: "Prepare your prompt",
      description: "Give AI the feature and your tests.",
      intro:
        "Asking AI to group gaps by risk makes it easier to decide what to do first.",
      panels: [
        { type: "prompt", heading: "Copy this prompt:", text: GAPS_PROMPT },
      ],
      task: "Replace the highlighted parts with your feature and your list from step 1, then run the prompt.",
    },
    {
      title: "Sort the suggestions",
      description: "Keep the gaps that matter.",
      intro:
        "AI will suggest more than you need. Sort its list before you write a single test.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Keep it if:",
            items: [
              { text: "It could really happen to your users." },
              { text: "It would hurt users or the business." },
              { text: "It isn't already covered somewhere else." },
            ],
          },
          right: {
            heading: "Skip it if:",
            items: [
              { text: "It doesn't apply to your product." },
              { text: "Another test already covers it." },
              { text: "It's too unlikely to be worth the time." },
            ],
          },
        },
      ],
      task: "Mark each suggestion as keep or skip.",
      remember: "AI lists possibilities. You decide what's worth testing.",
    },
    {
      title: "Check the usual blind spots",
      description: "Look where gaps often hide.",
      intro:
        "Some gaps show up again and again, and AI doesn't always mention them.",
      panels: [
        {
          type: "list",
          heading: "Common blind spots:",
          items: [
            { text: "Accessibility: keyboard, screen readers, and zoom." },
            { text: "Different browsers, devices, and slow connections." },
            {
              text: "Two things at once, like double clicks or two open tabs.",
            },
            {
              text: "Expired links, old sessions, and data from before a change.",
            },
          ],
        },
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "For this feature, what could go wrong for someone using only a keyboard or a screen reader? List specific scenarios to test.",
        },
      ],
      task: "Add any blind spots that apply to your keep list.",
    },
    {
      title: "Plan and share",
      description: "Decide what to add now and what can wait.",
      intro:
        "You're almost done! Turn your list into a plan your team can act on.",
      panels: [
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "Turn this list of gaps into a short test plan update for my team: what we'll add now, what we'll add later, and what we won't test and why.",
        },
      ],
      task: "Write tests for your high-risk gaps, and share the plan with your team.",
    },
  ],
};

// ---- More UX/UI tutorials ----
// TODO (UX writer): DRAFT copy. Please review and rewrite in GroundWork's
// voice.

const PROTECT_PARTICIPANTS = {
  title: "Protect participants",
  text: "Replace names, companies, emails, and anything identifying with labels like P1 before you paste anything into AI.",
};

const NOTES_PROMPT =
  "Act as a UX researcher. Summarize these interview notes for this research goal: [your research goal]. List the main points, and which participants said each one (like P1, P3). Include points where participants disagreed, and quote their own words where you can. Don't add conclusions that aren't in the notes. Notes: [paste your notes]";

TUTORIALS["ux-ui/summarize-interview-notes"] = {
  level: "Beginner",
  topic: "UX Research",
  intro:
    "Use AI to turn raw interview notes into a clear summary of what you heard, then check every point against your notes.",
  howAiCanHelp:
    "After a round of interviews you can have pages of notes. AI can pull out the main points, group similar comments, and draft a summary in minutes. But it can merge different people's views, smooth over disagreements, or add conclusions nobody said. Use its summary as a first pass, and check every point against what participants actually told you.",
  beforeYouStart: [
    {
      title: "Type up your notes",
      text: "Put all your notes in one document, with who said what clearly marked.",
    },
    PROTECT_PARTICIPANTS,
    {
      title: "Know your goal",
      text: "Have your research goal handy, so the summary focuses on what you wanted to learn.",
    },
  ],
  toolsIntro:
    "Any of these can summarize notes. Use the one your team already has, with a work account if possible.",
  tools: AI_TOOLS,
  prompt: NOTES_PROMPT,
  exampleIntro:
    "Here's the prompt filled in after interviews for a meal-planning app. Yours will look different, and that's fine.",
  example:
    "Act as a UX researcher. Summarize these interview notes for this research goal: understand how busy parents plan weekly meals. List the main points, and which participants said each one (like P1, P3). Include points where participants disagreed, and quote their own words where you can. Don't add conclusions that aren't in the notes. Notes: P1: plans every Sunday night on a paper list. “The kids change their minds by Wednesday.” P2: doesn't plan, decides around 5 pm, orders takeout twice a week. P3: uses a notes app and plans around the kids' sports practices.",
  checklistIntro: "Before you share your summary, check that:",
  checklist: [
    "Every point matches something a participant said.",
    "Each point shows who said it.",
    "Disagreements are kept, not smoothed over.",
    "There are no names or identifying details.",
  ],
  steps: [
    {
      title: "Prepare your notes",
      description: "Clean them up and remove names.",
      intro:
        "Good notes in means a good summary out. A few minutes of cleanup helps a lot.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Before you paste:",
            items: [
              {
                label: "Label participants",
                text: "P1, P2, P3 instead of names.",
              },
              {
                label: "Remove details",
                text: "Companies, locations, anything identifying.",
              },
              {
                label: "Keep their words",
                text: "Exact quotes are gold. Keep them in quotation marks.",
              },
            ],
          },
          right: {
            heading: "Example:",
            items: [
              { text: "P1: “I plan everything on Sunday night.”" },
              { text: "P2: “Honestly, I decide at 5 pm.”" },
              { text: "P3: Plans around the kids' sports practices." },
            ],
          },
        },
      ],
      task: "Clean up your notes and replace every name with a participant label.",
    },
    {
      title: "Prepare your prompt",
      description: "Give AI your goal and your notes.",
      intro:
        "Telling AI not to add its own conclusions keeps the summary true to what people said.",
      panels: [
        { type: "prompt", heading: "Copy this prompt:", text: NOTES_PROMPT },
      ],
      task: "Replace the highlighted parts with your goal and notes, then run the prompt.",
    },
    {
      title: "Check every point",
      description: "Compare the summary to your notes.",
      intro:
        "AI summaries can sound right and still be wrong. Go back to your notes for each point.",
      panels: [
        {
          type: "list",
          heading: "Watch for:",
          items: [
            { text: "Points nobody actually said." },
            { text: "Two different opinions merged into one." },
            { text: "One person's view written as if everyone agreed." },
            { text: "Quotes that were reworded." },
          ],
        },
      ],
      task: "Check each point against your notes, and fix or remove anything that doesn't match.",
      remember: "If it's not in your notes, it doesn't go in the summary.",
    },
    {
      title: "Find the patterns",
      description: "Group points into themes.",
      intro:
        "Once the points are right, look for what several people have in common.",
      panels: [
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "Group these points into 3 to 5 themes. For each theme, say how many participants mentioned it and include one quote.",
        },
      ],
      task: "Review the themes, rename any that don't fit, and check the counts.",
      remember:
        "A theme from one participant is an observation, not a pattern.",
    },
    {
      title: "Share what you learned",
      description: "Write a summary your team can use.",
      intro:
        "You're almost done! Turn your notes into something your team will actually read.",
      panels: [
        {
          type: "list",
          heading: "A good research summary includes:",
          items: [
            { text: "Your research goal." },
            { text: "Who you talked to, without names." },
            { text: "The main themes, with quotes." },
            { text: "Open questions for next time." },
          ],
        },
      ],
      task: "Write a short summary and share it with your team.",
    },
  ],
};

const FEEDBACK_PROMPT =
  "Act as a UX researcher. Here are [number] open-ended responses to the question: [the question you asked]. Group them into themes. For each theme, give a short name, how many responses fit it, and 2 example quotes copied exactly. Then list any responses that don't fit a theme. Responses: [paste the responses, one per line]";

TUTORIALS["ux-ui/analyze-open-ended-feedback"] = {
  level: "Intermediate",
  topic: "UX Research",
  intro:
    "Use AI to sort open-ended survey answers or reviews into themes, then check the themes against the real responses.",
  howAiCanHelp:
    "Open-ended feedback, like survey comments, app reviews, or support tickets, is full of insight but slow to read. AI can sort hundreds of comments into themes, count how often each one comes up, and pull out example quotes. But it can miscount, build a theme out of a few loud comments, or miss feedback written in different words. Spot-check its work against the raw responses before you share anything.",
  beforeYouStart: [
    {
      title: "Gather the feedback",
      text: "Export the responses into one list, one response per line.",
    },
    {
      title: "Protect people",
      text: "Delete names, emails, order numbers, and anything identifying before you paste.",
    },
    {
      title: "Know your question",
      text: "Decide what you want to learn, like “Why do people cancel?”",
    },
  ],
  toolsIntro:
    "Any of these can sort feedback. For very long lists, Claude and ChatGPT can also read an uploaded spreadsheet.",
  tools: AI_TOOLS,
  prompt: FEEDBACK_PROMPT,
  exampleIntro:
    "Here's the prompt filled in for a sign-up survey. Yours will look different, and that's fine.",
  example:
    "Act as a UX researcher. Here are 120 open-ended responses to the question: “What almost stopped you from signing up?” Group them into themes. For each theme, give a short name, how many responses fit it, and 2 example quotes copied exactly. Then list any responses that don't fit a theme. Responses: (120 responses, one per line)",
  checklistIntro: "Before you share your findings, check that:",
  checklist: [
    "The theme counts roughly match your own spot check.",
    "Every quote is copied exactly from a real response.",
    "Responses that didn't fit a theme weren't ignored.",
    "There are no names or personal details.",
  ],
  steps: [
    {
      title: "Gather the responses",
      description: "Collect the feedback in one list.",
      intro: "Start with one clean list, so AI can read every response.",
      panels: [
        {
          type: "compare",
          left: {
            heading: "Where feedback lives:",
            items: [
              { text: "Open-ended survey questions." },
              { text: "App store or product reviews." },
              { text: "Support tickets and chat logs." },
            ],
          },
          right: {
            heading: "Get it ready:",
            items: [
              { text: "One response per line." },
              { text: "Names, emails, and order numbers removed." },
              { text: "The original wording kept, typos and all." },
            ],
          },
        },
      ],
      task: "Put your responses in one list and remove anything personal.",
    },
    {
      title: "Prepare your prompt",
      description: "Give AI the question and the responses.",
      intro:
        "Asking for counts and exact quotes makes the results easier to check.",
      panels: [
        { type: "prompt", heading: "Copy this prompt:", text: FEEDBACK_PROMPT },
      ],
      task: "Replace the highlighted parts and run the prompt.",
    },
    {
      title: "Spot-check the themes",
      description: "Make sure the themes hold up.",
      intro:
        "AI can miscount or file a comment under the wrong theme. Check a sample yourself.",
      panels: [
        {
          type: "list",
          heading: "How to check:",
          items: [
            { text: "Pick 10 responses at random and sort them yourself." },
            { text: "Compare your sorting to AI's." },
            { text: "Search your list for each quote to make sure it's real." },
            { text: "Read every response that didn't fit a theme." },
          ],
        },
      ],
      task: "Spot-check 10 responses and fix any theme that doesn't hold up.",
      remember: "A theme is only as good as the responses behind it.",
    },
    {
      title: "Look for what's missing",
      description: "Catch what the themes leave out.",
      intro: "The most important feedback isn't always the most common.",
      panels: [
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "Which responses mention a problem that none of the themes cover? Which themes might be about the same underlying issue?",
        },
        {
          type: "list",
          heading: "Ask yourself:",
          items: [
            {
              text: "Did a small group raise something serious, like an accessibility barrier?",
            },
            { text: "Are two themes really the same problem?" },
            { text: "Is anything surprising?" },
          ],
        },
      ],
      task: "Add any important feedback the themes missed.",
    },
    {
      title: "Share the findings",
      description: "Turn themes into next steps.",
      intro:
        "You're almost done! Share what you found in a way your team can act on.",
      panels: [
        {
          type: "prompt",
          heading: "Try this prompt:",
          text: "Turn these themes into a short summary for my team: the top 3 themes, how many people mentioned each, one quote for each, and one suggested next step.",
        },
      ],
      task: "Write your summary, double-check the numbers, and share it.",
    },
  ],
};

export function getTutorial(areaSlug, taskSlug) {
  return TUTORIALS[`${areaSlug}/${taskSlug}`];
}
