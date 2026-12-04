<div align="center">

<img src="public/favicon.svg" alt="" width="72" height="72" />

# GroundWork

**Learn how you can work with AI — one tutorial at a time.**

Free, step-by-step AI tutorials for real work tasks, built to help women and people of marginalized genders close the AI adoption gap.

[![Netlify Status](https://api.netlify.com/api/v1/badges/66a90228-7c4a-4fb7-a79b-473f72bd97f5/deploy-status)](https://app.netlify.com/projects/slumber-squad/deploys)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2_AA-6e11b0)

**[Visit the live site →](https://slumber-squad.netlify.app)**

<img src="docs/screenshots/home-dark.jpg" alt="The GroundWork homepage in dark mode: the headline 'Learn how you can work with AI, one tutorial at a time', a search box, a photo of three women looking at a laptop, and cards for the UX/UI, Development and QA/Testing work areas." width="900" />

</div>

---

## Contents

- [About](#about)
- [Features](#features)
- [Screenshots](#screenshots)
- [Accessibility](#accessibility)
- [Tech stack](#tech-stack)
- [Design decisions](#design-decisions)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Adding content](#adding-content)
- [Deployment](#deployment)
- [Testing](#testing)
- [Lessons learned](#lessons-learned)
- [Roadmap](#roadmap)
- [Team and credits](#team-and-credits)
- [Contributing](#contributing)
- [License](#license)

---

## About

**The problem.** AI is changing how work gets done, but not everyone gets the same encouragement to try it. When some people are invited to experiment with AI at work and others aren't, that becomes a gap in skills and opportunities, and it falls hardest on women and people of marginalized genders.

**What GroundWork does.** It gives people a low-pressure place to build real AI skills for the job they actually do. Pick a work area, choose a task, and follow a short tutorial with a prompt to copy, a worked example, and a checklist for reviewing what the AI gives you. No account, no sign-up, no tracking.

**The approach.** Every tutorial teaches the same habit: **AI drafts, you check.** Each one ends by reviewing the output for accuracy, bias and privacy, because the person using the tool is still the expert.

GroundWork was built by **Slumber Squad** at [Cherry on Tech](https://github.com/cherryontech).

---

## Features

**Learning**

- **9 step-by-step tutorials** across UX/UI, Development and QA/Testing, each with 5 steps, copyable prompts, a filled-in example and a "check your result" list
- **6 work areas** (UX/UI, Data Analysis, Development, Product Management, QA/Testing, Marketing), each with a "What's [area]?" card explaining the field, the skills that carry over to other jobs, and related careers
- **Coming soon areas are still useful:** you can read about a field and see the planned tutorials before they're written
- **Highlighted prompt fill-ins:** the `[parts to replace]` in each prompt are highlighted, and copying keeps the original prompt
- **Saved progress:** the tutorial overview offers "Continue tutorial (step 3 of 5)", saved in your own browser only

**Finding things**

- **Search** with filters by work area and tool, sorting, a "best result", and suggestions when nothing matches
- **Stage filters** on each work area (for example Plan, Review, Report for QA/Testing)
- **Real page addresses** (`/work-areas/ux-ui`) that can be bookmarked, shared and refreshed

**Polish**

- **Dark mode by default**, with a light/dark toggle that remembers your choice and never flashes the wrong colors on load
- **"Was this tutorial helpful?"** feedback on the finished page, collected with Netlify Forms (no backend, no personal data)
- **Link previews** for Slack, LinkedIn and iMessage, a custom 404 page, and an iPhone home-screen icon

---

## Screenshots

| Work area page                                                                                                                                                                                        | Tutorial overview                                                                                                                                                                                               |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/work-area.jpg" alt="The UX/UI work area page with the expanded 'What's UX/UI?' card in two columns, adjacent career tiles, and a 'How to get started' tip." width="440" /> | <img src="docs/screenshots/tutorial-overview.jpg" alt="The 'Write unit tests' tutorial overview with level and topic tags, a Start tutorial button, the five steps, and an 'On this page' menu." width="440" /> |
| **Tutorial step**                                                                                                                                                                                     | **Light mode**                                                                                                                                                                                                  |
| <img src="docs/screenshots/tutorial-step.jpg" alt="Step 4 of the 'Summarize a bug report' tutorial, with a five-step progress list on the left and severity levels on the right." width="440" />      | <img src="docs/screenshots/home-light.jpg" alt="The GroundWork homepage in light mode." width="440" />                                                                                                          |

<p align="center">
  <img src="docs/screenshots/mobile.jpg" alt="A tutorial step on a phone: numbered step circles, the step title, and a prompt with its fill-in parts highlighted." width="260" />
  <br /><em>On a phone (390px)</em>
</p>

---

## Accessibility

Accessibility isn't a feature we added at the end. It shaped how GroundWork was built, because the people it's for include people with disabilities.

**What we built in**

- **Semantic HTML first:** real buttons, links, lists, headings and landmarks, and native radio buttons and selects instead of custom widgets, so keyboard and screen reader support comes built in
- **Keyboard support everywhere:** a skip link, a visible focus ring on every Tab stop, arrow keys in filter groups, and focus moved to the new page's heading after every navigation
- **Screen reader details:** live announcements ("Prompt copied to clipboard", task counts), `aria-current` on the current page and step, `aria-expanded` on Read more, a spoken version of names screen readers mispronounce ("A/B test" read as "A-B"), and prompt fill-ins read as "fill in: your role" instead of "left bracket… right bracket"
- **Contrast checked in both themes:** every text color in dark mode is at least 5.5:1 (WCAG AA needs 4.5:1)
- **Readable line lengths:** wide layouts use two columns to keep lines around 95 characters instead of 200
- **Plain language:** no idioms in the interface, and bold labels so meaning never depends on color or icons alone
- **Respects your settings:** reduced motion, 200% zoom, text spacing, and Windows high contrast (forced colors)
- **Honest content:** no made-up dates, counts or details. A task shows only the information that's real.

**How we test it**

- [axe-core](https://github.com/dequelabs/axe-core) (WCAG 2.0, 2.1 and 2.2 AA plus best practices) on every page, in light and dark mode: **0 violations**
- [Sa11y](https://sa11y.netlify.app/) on every page: **0 errors**
- Automated keyboard walks, plus checks at 320px wide, 200% zoom, increased text spacing, forced colors and reduced motion
- Manual testing with **NVDA** on Chrome, Edge and Firefox

---

## Tech stack

|             | Tool                                       | Why we use it                                                          |
| ----------- | ------------------------------------------ | ---------------------------------------------------------------------- |
| **UI**      | [React 19](https://react.dev/)             | Components and state, with every page built from data files            |
| **Build**   | [Vite 8](https://vite.dev/)                | Fast local dev server and production builds                            |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) | Design tokens from the Figma UI kit, defined once in `@theme`          |
| **Routing** | Browser History API                        | Real page addresses with no router dependency (`src/lib/history.js`)   |
| **Quality** | ESLint + Prettier                          | Consistent, readable code                                              |
| **Hosting** | [Netlify](https://www.netlify.com/)        | Continuous deployment, deploy previews, and Netlify Forms for feedback |
| **Design**  | [Figma](https://www.figma.com/)            | Mockups, UI kit and design audit                                       |
| **Testing** | Playwright, axe-core, Sa11y                | Automated accessibility and keyboard checks                            |

The app has **4 runtime dependencies** (React, React DOM, Tailwind and its Vite plugin), no backend, and no tracking.

---

## Design decisions

**Content lives in data files, not components.** Work areas, tutorials and the "What's [area]?" copy are plain JavaScript objects in `src/data/`. Adding a tutorial means adding one entry, and the pages, search and counts update automatically. Teammates who don't write React can edit copy without touching components.

**Work areas open up on their own.** An area is "Available now" as soon as it has one finished tutorial. Until then it's "Coming soon", but its page still opens, so the status can't drift out of sync with the content.

**No made-up data.** Early versions showed placeholder dates ("2d") and tool chips on unfinished tasks. We removed them: invented details make people trust the real ones less.

**Real page addresses instead of `#` links.** We started with hash routing (`/#work-areas`), which made accessibility checkers flag every link as a broken same-page link. Switching to the History API gave us clean, shareable addresses and took Sa11y from 9–29 errors per page to 0. A Netlify `_redirects` rule makes refreshing any page work, and old `#` links still redirect.

**Dark mode by default.** The team chose dark as the default look. The theme is set by a tiny script in `index.html` before the page draws, so there's never a flash of the wrong colors. Every color is a CSS variable, so the whole site switches at once.

**Collapsible "What's [area]?" card.** It starts collapsed on areas with tutorials, so the tasks stay near the top, and open on "Coming soon" areas, where the copy is the main content.

**Two columns for long text.** On wide screens, the card splits into two columns so lines stay readable. The team picked this from three mocked-up options after we compared line lengths.

---

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19 or newer (Vite 8 requirement)
- npm (comes with Node)

### Install and run

```bash
git clone https://github.com/cherryontech/slumber-squad.git
cd slumber-squad
npm install
npm run dev
```

Then open the local URL printed in your terminal (usually http://localhost:5173).

### Scripts

| Script            | What it does                                                        |
| ----------------- | ------------------------------------------------------------------- |
| `npm run dev`     | Starts the local dev server with hot reload                         |
| `npm run build`   | Builds the production site into `dist/` (this is what Netlify runs) |
| `npm run preview` | Serves the production build locally, to test what will deploy       |
| `npm run lint`    | Checks the code with ESLint                                         |
| `npm run format`  | Formats every file with Prettier                                    |

---

## Project structure

```text
slumber-squad/
├── index.html            # Page shell: meta tags, link previews, theme script, hidden Netlify form
├── public/
│   ├── _redirects        # Netlify: serve the app for every address, so refresh works
│   ├── favicon.svg       # Building blocks logo
│   ├── og-image.jpg      # Link preview image
│   ├── images/           # Hero and About photos
│   └── logos/            # ChatGPT, Claude and Copilot logos
├── docs/screenshots/     # Images used in this README
└── src/
    ├── main.jsx          # Entry point (upgrades old # links before the app starts)
    ├── App.jsx           # Routes, page titles, focus after navigation
    ├── index.css         # Design tokens (light + dark) and global styles
    ├── data/
    │   ├── workAreas.js  # Work areas, stages and tasks
    │   ├── tutorials.js  # All tutorial content
    │   └── areaDetails.js# "What's [area]?" copy
    ├── lib/              # Routing, search, saved progress, theme
    ├── components/       # Header, Footer, cards, filters, copy button, feedback form…
    └── pages/            # One file per page type
```

---

## Adding content

**A new tutorial**

1. In `src/data/workAreas.js`, find the task and add its `tools`, `format` and `minutes`.
2. In `src/data/tutorials.js`, add an entry keyed `"<area-slug>/<task-slug>"`, for example `"data-analysis/clean-up-a-spreadsheet"`. The comment at the top of the file explains every field.
3. Run `npm run dev` and open the task. If it's the area's first tutorial, the area moves to "Available now" automatically.

**"What's [area]?" copy:** edit that area's entry in `src/data/areaDetails.js`.

**Copy marked `TODO (UX writer)`** is a draft waiting for review.

---

## Deployment

GroundWork deploys automatically with **Netlify**:

- **Production:** every merge into `main` deploys to [slumber-squad.netlify.app](https://slumber-squad.netlify.app).
- **Deploy previews:** every pull request gets its own preview link, so changes can be checked before merging.
- **Feedback form:** responses appear in Netlify under **Forms › tutorial-feedback**. Form detection must stay turned on in the site settings.

---

## Testing

Before merging, every change is checked with:

- `npm run lint` and `npm run build`
- axe-core and Sa11y on every affected page, in light and dark mode
- Keyboard-only walkthroughs and screen widths from 320px to 1920px
- The Netlify deploy preview, including refreshing a deep link

For manual screen reader testing, use NVDA on Windows (Chrome, Edge or Firefox) or VoiceOver on iPhone. See [CONTRIBUTING.md](./CONTRIBUTING.md) for the QA workflow and how to report bugs.

---

## Lessons learned

- **Automated checks aren't enough.** axe passed while NVDA on Edge still skipped options in a filter. Same page, different browser and screen reader, different result.
- **Pick the right HTML element first.** Rebuilding custom toggle buttons as native radio buttons gave us arrow keys and screen reader support for free.
- **Small routing choices have big accessibility effects.** Hash links looked fine but made every link "broken" to accessibility checkers.
- **Placeholder data sticks around.** Fake dates and tool chips shipped as if they were real until we removed them on purpose.
- **Readability is a design decision.** Full-width text matched the mockup but meant 200-character lines. Showing the team mockups with measured line lengths made the trade-off clear.
- **Plain language is accessibility too.** We swapped idioms like "get your foot in the door" for plain wording that works for screen readers, second-language readers and literal readers.
- **Write the docs as you go.** Comments in the data files let writers and designers change content without asking a developer.
- **AI is a great pair programmer when you stay in charge.** We used AI tools for Figma-to-code, testing and documentation, and reviewed and tested every change ourselves. It's the same habit GroundWork teaches.

---

## Roadmap

- [ ] Data Analysis tutorials (the area opens up automatically once the first one is added)
- [ ] Tutorials for Product Management and Marketing
- [ ] UX writer review of all draft tutorial copy
- [ ] A "jargon dictionary" of AI and tech terms
- [ ] More screen reader testing with VoiceOver on macOS and TalkBack on Android
- [ ] Privacy-friendly visit counts (no cookies)

---

## Team and credits

Built by **Slumber Squad** at **Cherry on Tech**.

| Name               | Role        | LinkedIn                                                                     |
| ------------------ | ----------- | ---------------------------------------------------------------------------- |
| Mariana Pineda     | Design      | [Mariana on LinkedIn](https://www.linkedin.com/in/mariana-pineda-a8b0a9243/) |
| Alyssa Keil        | UX writing  | <!-- TODO: add Alyssa's LinkedIn link -->                                    |
| Michelle Armstrong | Development | [Michelle on LinkedIn](https://www.linkedin.com/in/linmicarm/)               |

**Photos:** hero and About photos by [Christina @ wocintechchat.com M](https://unsplash.com/@wocintechchat) on Unsplash, under the [Unsplash License](https://unsplash.com/license).

**Logos:** ChatGPT, Claude and Copilot logos belong to OpenAI, Anthropic and Microsoft, and are used only to identify their tools.

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for branch naming, the pull request process, QA testing and how to report bugs.

## License

Licensed under the [Hippocratic License 3.0](./LICENSE.md).
