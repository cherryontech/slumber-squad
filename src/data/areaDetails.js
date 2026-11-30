// "About this area" content for each work area's page, keyed by the area's
// slug (see data/workAreas.js). Copy from the team (Nov 30, 2026); the
// Product Management, QA/Testing and Marketing copy was approved Nov 30.
//
// Every area page shows this, including "Coming soon" areas, so people can
// learn about a field even before its tutorials are ready. An area without
// an entry here simply doesn't show the About section.
//
// Fields:
//   whatItIs     paragraphs under "What it is"
//   carryOver    "Where these skills carry over": { label, text } pairs.
//                The label is shown in bold, like "Asking better questions."
//   careers      "Adjacent careers": { role, text } pairs
//   careersIntro optional line above the careers list
//   closing      optional paragraph after the careers list

export const AREA_DETAILS = {
  "ux-ui": {
    whatItIs: [
      "UX stands for user experience. It’s about how something works for the person using it: whether they can find what they need, finish what they came to do, and not feel lost along the way. UI stands for user interface. It’s the part you actually see and touch, like buttons, menus, colors, type, and layout. UX is the thinking behind the experience. UI is how that thinking shows up on the screen.",
      "The two overlap constantly, and a lot of people do both. A UX designer might interview users, map out a flow, and sketch a rough version of a screen. A UI designer turns that into a polished, consistent design. AI is now part of this work, from drafting layouts to summarizing research, but the core of the job hasn’t changed: understanding people and making things that work for them.",
    ],
    carryOverIntro:
      "You don’t have to become a designer to use what you learn here. A few skills travel well:",
    carryOver: [
      {
        label: "Thinking from the user’s side.",
        text: "Useful in writing, teaching, sales, management, or anywhere you’re trying to explain something to someone else.",
      },
      {
        label: "Asking better questions.",
        text: "User research is mostly about listening for what people do, not just what they say. That helps in customer support, journalism, and product work.",
      },
      {
        label: "Organizing information clearly.",
        text: "Deciding what goes first, what gets cut, and what needs a label makes presentations, documents, and websites easier to follow.",
      },
      {
        label: "Testing before committing.",
        text: "Trying a rough version early saves time in almost any project.",
      },
    ],
    careersIntro:
      "UX/UI sits next to a lot of other fields. These are some common paths:",
    careers: [
      {
        role: "UX researcher",
        text: "Studies how people use products and turns findings into recommendations.",
      },
      {
        role: "Product designer",
        text: "Covers the full process, from research to final screens.",
      },
      {
        role: "Content designer or UX writer",
        text: "Writes the words inside products, like buttons, error messages, and instructions.",
      },
      {
        role: "Product manager",
        text: "Decides what gets built and why, working closely with designers and engineers.",
      },
      { role: "Front-end developer", text: "Builds the interface in code." },
      {
        role: "Accessibility specialist",
        text: "Makes sure products work for people with different abilities.",
      },
      {
        role: "Service designer",
        text: "Looks at the whole experience around a product, including the steps that happen offline.",
      },
    ],
    closing:
      "Entry-level design roles can be competitive, so a portfolio of real, practiced work matters. The adjacent paths above are good ways in if you’d rather come at it from writing, research, or technical skills.",
  },

  "data-analysis": {
    whatItIs: [
      "Data analysis is the work of turning raw information into answers. You collect numbers, text, or records, clean them up, look for patterns, and explain what they mean. It might be as simple as finding out which product sells best, or as involved as figuring out why customers leave after three months. The goal is always the same: help someone make a better decision than they could have made on a hunch.",
      "Most analysis follows a loose cycle. You start with a question, find the data that might answer it, clean out the errors and gaps, explore it with tools like spreadsheets, SQL, or Python, and then present what you found. AI can speed up parts of this, like writing formulas, spotting outliers, or drafting a summary. It can also get things wrong with total confidence, so knowing how to check the results is a core skill.",
    ],
    carryOver: [
      {
        label: "Questioning numbers.",
        text: "Knowing how to ask “compared to what?” and “how was this measured?” helps you read news, reports, and pitches more critically.",
      },
      {
        label: "Spotting patterns.",
        text: "Useful in operations, finance, marketing, healthcare, and anywhere trends matter.",
      },
      {
        label: "Cleaning up messy information.",
        text: "Most real-world data is inconsistent. Getting it into shape is a skill that applies to almost any role that touches spreadsheets.",
      },
      {
        label: "Explaining findings simply.",
        text: "A good analysis that nobody understands doesn’t change anything. This pairs well with writing, teaching, and management.",
      },
    ],
    careers: [
      {
        role: "Data analyst",
        text: "Answers business questions using data, often in spreadsheets, SQL, and dashboards.",
      },
      {
        role: "Business intelligence analyst",
        text: "Builds the reports and dashboards teams use to track performance.",
      },
      {
        role: "Data scientist",
        text: "Uses statistics and machine learning to build predictive models.",
      },
      {
        role: "Data engineer",
        text: "Builds and maintains the systems that collect and store data.",
      },
      {
        role: "Market or research analyst",
        text: "Studies customers, competitors, and trends.",
      },
      {
        role: "Operations or financial analyst",
        text: "Uses data to improve processes or guide budgets.",
      },
      {
        role: "Data journalist",
        text: "Finds and tells stories in public data.",
      },
    ],
    closing:
      "You can start with the basics and build up. Spreadsheet skills alone open a lot of doors, and each step into SQL or Python opens more.",
  },

  development: {
    whatItIs: [
      "Development, or software development, is the work of building the programs, apps, and websites people use every day. Developers write code, which is a set of precise instructions a computer can follow. Some build what you see on screen (front end). Some build what runs behind the scenes, like databases and servers (back end). Others do both. Underneath all of it is problem solving: breaking a big, vague goal into small steps that work.",
      "AI has changed how a lot of code gets written. It can draft functions, explain errors, and suggest fixes in seconds. It can also produce code that looks right and isn’t, so understanding what the code does still matters. The people who get the most from these tools are the ones who can read, test, and question what they’re given.",
    ],
    carryOver: [
      {
        label: "Breaking big problems into small ones.",
        text: "Helpful in project planning, research, and any task that feels overwhelming at first.",
      },
      {
        label: "Thinking in logic and steps.",
        text: "Useful for building clear processes, writing instructions, and automating repetitive work.",
      },
      {
        label: "Debugging.",
        text: "Finding out why something isn’t working, one variable at a time, is a skill that applies to troubleshooting almost anything.",
      },
      {
        label: "Learning in public.",
        text: "Developers read documentation, search for answers, and ask for help constantly. That habit makes picking up any new tool easier.",
      },
    ],
    careers: [
      {
        role: "Front-end developer",
        text: "Builds the parts of a site or app people see and interact with.",
      },
      {
        role: "Back-end developer",
        text: "Builds the servers, databases, and logic behind the scenes.",
      },
      { role: "Full-stack developer", text: "Works across both." },
      { role: "QA or test engineer", text: "Finds problems before users do." },
      {
        role: "DevOps engineer",
        text: "Keeps software running smoothly once it’s released.",
      },
      {
        role: "Technical writer",
        text: "Explains how software works through documentation and guides.",
      },
      {
        role: "Solutions engineer",
        text: "Helps customers use technical products, blending code with communication.",
      },
      {
        role: "Product manager",
        text: "Decides what gets built, working closely with developers.",
      },
    ],
    closing:
      "Entry-level roles can be competitive, so building small, real projects is the best way to show what you can do. Roles like QA, technical writing, and support are common ways in.",
  },

  "product-management": {
    whatItIs: [
      "Product management is the work of deciding what gets built, for whom, and why. Product managers (PMs) gather what users need, what the business needs, and what the team can realistically build, then turn that into a clear plan. They write requirements, set priorities, and keep designers, engineers, and stakeholders moving in the same direction. They usually don’t build the product themselves. Their job is to make sure the right thing gets built.",
      "Much of the work is communication: writing documents, running meetings, and saying “not yet” to good ideas so the most important ones get done. AI can help draft requirements, summarize feedback, and organize research. It can’t decide what matters to your users or your team, so judgment and clear thinking are still the core skills.",
    ],
    carryOver: [
      {
        label: "Prioritizing.",
        text: "Deciding what matters most, and what can wait, helps in any job with more work than time.",
      },
      {
        label: "Writing clearly.",
        text: "Turning a fuzzy idea into a clear document is useful in operations, consulting, and leadership.",
      },
      {
        label: "Bringing people together.",
        text: "Getting design, engineering, and business teams to agree is a skill any team lead or organizer needs.",
      },
      {
        label: "Listening to users.",
        text: "Hearing the problem behind a request helps in sales, support, and service roles.",
      },
    ],
    careers: [
      { role: "Product manager", text: "Decides what gets built and why." },
      {
        role: "Product owner",
        text: "Manages the day-to-day backlog for a development team.",
      },
      {
        role: "Project or program manager",
        text: "Keeps timelines, budgets, and teams on track.",
      },
      {
        role: "Product marketing manager",
        text: "Explains a product’s value to customers and the market.",
      },
      {
        role: "Business analyst",
        text: "Turns business needs into detailed requirements.",
      },
      {
        role: "UX researcher",
        text: "Studies users to guide product decisions.",
      },
      {
        role: "Product operations",
        text: "Builds the tools and processes product teams use.",
      },
    ],
    closing:
      "Many PMs start in other roles, like support, design, engineering, or operations. Experience with users and a habit of clear writing are good ways in.",
  },

  "qa-testing": {
    whatItIs: [
      "Quality assurance (QA) is the work of making sure software works the way it should, for everyone who uses it. Testers check new features, try to break things on purpose, and report what they find clearly enough for developers to fix it. Some testing is manual: clicking through a site, trying odd inputs, using a keyboard or screen reader. Some is automated: code that checks the software every time it changes.",
      "Good QA isn’t just finding bugs. It’s thinking like a user who’s in a hurry, using an old phone, or relying on assistive tech. AI can help draft test cases, summarize bug reports, and suggest edge cases. It can also miss what a real person would notice, so curiosity and attention to detail still matter most.",
    ],
    carryOver: [
      {
        label: "Attention to detail.",
        text: "Noticing what’s slightly off is valuable in editing, compliance, finance, and operations.",
      },
      {
        label: "Clear bug reports.",
        text: "Writing exactly what happened, step by step, makes you better at any kind of troubleshooting or documentation.",
      },
      {
        label: "Thinking about edge cases.",
        text: "Asking “what if?” helps in planning, risk management, and policy work.",
      },
      {
        label: "Advocating for users.",
        text: "Speaking up for people who might be left out, including users with disabilities, matters in any role that serves the public.",
      },
    ],
    careers: [
      {
        role: "QA analyst or manual tester",
        text: "Tests features by hand and reports issues.",
      },
      {
        role: "QA automation engineer",
        text: "Writes code that tests software automatically.",
      },
      {
        role: "Accessibility tester",
        text: "Checks that products work with screen readers, keyboards, and other assistive tech.",
      },
      {
        role: "Software developer",
        text: "Many developers start in QA.",
      },
      {
        role: "Release manager",
        text: "Coordinates when and how software ships.",
      },
      {
        role: "Support engineer",
        text: "Investigates problems customers report.",
      },
      {
        role: "Business analyst",
        text: "Defines what “working” should mean before it’s built.",
      },
    ],
    closing:
      "QA is one of the more common ways into tech. Careful manual testing is a great start, and learning a little code for automation opens more doors.",
  },

  marketing: {
    whatItIs: [
      "Marketing is the work of helping the right people find, understand, and choose a product or service. It covers a lot of ground: writing emails and social posts, planning campaigns, studying customers, designing ads, and measuring what’s working. Some marketers focus on words and stories. Others focus on numbers, like how many people clicked, signed up, or came back.",
      "AI has become a big part of marketing. It can draft subject lines, brainstorm campaign ideas, and summarize results in seconds. It can also sound generic or get facts wrong, so knowing your audience, keeping your brand’s voice, and checking the numbers are still the core of the job.",
    ],
    carryOver: [
      {
        label: "Knowing your audience.",
        text: "Understanding what people care about helps in sales, fundraising, teaching, and job hunting.",
      },
      {
        label: "Writing to persuade.",
        text: "Clear, convincing writing is useful in proposals, cover letters, and any pitch.",
      },
      {
        label: "Measuring what works.",
        text: "Comparing results and learning from them pairs well with data analysis and operations.",
      },
      {
        label: "Telling a story.",
        text: "Turning facts into a message people remember helps in presentations, leadership, and community work.",
      },
    ],
    careers: [
      {
        role: "Content marketer or copywriter",
        text: "Writes the words in campaigns, emails, and websites.",
      },
      {
        role: "Social media manager",
        text: "Plans and runs a brand’s social channels.",
      },
      {
        role: "Email or lifecycle marketer",
        text: "Reaches customers at each stage of their journey.",
      },
      {
        role: "Marketing analyst",
        text: "Measures campaign results and finds what’s working.",
      },
      {
        role: "Product marketing manager",
        text: "Explains a product’s value and helps launch it.",
      },
      {
        role: "Brand designer",
        text: "Creates the visual look of campaigns and brands.",
      },
      {
        role: "SEO specialist",
        text: "Helps people find a site through search.",
      },
    ],
    closing:
      "A small portfolio goes a long way in marketing, like a campaign you ran, posts you wrote, or results you measured. Volunteer and freelance work count too.",
  },
};
