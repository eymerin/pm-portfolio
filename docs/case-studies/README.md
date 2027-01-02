---
type: index
---

# Case Study Documentation

Detailed product data for each case study. These files are the source of truth for implementing and updating the portfolio case study pages.

## The format every case study follows

FreshPrep and MakePerfect set the format. Read both pages before writing or changing one. The shared parts are in `components/case-study/kit.tsx`, so a change there reaches every page.

| # | Section | What it does |
|---|---|---|
| 1 | Hero | Name, what it does and for whom, three cited numbers, buttons to the demos and to the live app if there is one. Right below: the three decisions that matter most |
| 2 | Problem | The user's problem as a headline, four ways it shows up |
| 3 | Market | The gap and the first target user. Folded: market detail and how the gap was checked |
| 4 | Insight | The one idea behind the design, and the harder problem |
| 5 | Business case | The one metric the design centers on, a model with a low case, a high case and what would prove it wrong. Folded: decisions mapped to metrics |
| 6 | Demos | Four working demos, each with a problem and a decision. Two in view, two folded |
| 7 | Decisions | "What I chose and why," each with its tradeoff. Five in view, three folded |
| 8 | Scope | What it has, what waited, what changed during build, all folded |
| 9 | Metrics | Whether there are results, the first number to watch and a hypothesis. Folded: all metrics, revenue paths |
| 10 | Next | Priorities, what building it taught me, one closing line only this project could have, then the next project |

- Lead with the product and the user's problem. Mistakes go in section 8, in a line or two.
- FreshPrep also has a UX audit, between Scope and Metrics.
- Aim for about 1,500 words in view. Fold good detail instead of deleting it.
- Don't reuse sentences between pages.
- Cite every outside number with its source and year. Link it from `lib/sources.ts`, but only to a page you've opened that says the same thing. Label anything modeled.
- Demos follow the real app's rules and look. They're scripted: no AI calls, no accounts, no network.
- Check every product fact against the app's own repo.

## Structure

Each case study has its own folder with these files:

| File | Contents |
|---|---|
| `overview.md` | Product thesis, origin, strategic constraints, current state |
| `iterations.md` | Major product pivots during build — what changed and why |
| `data-model.md` | Full data model, persistence, system mechanics |
| `screens-and-flows.md` | Navigation IA, every screen, key user flows |
| `roadmap.md` | Near-term and larger future opportunities |
| `case-study-narrative.md` | Case study angle, strongest PM decisions, gaps vs. live page |

## Case Studies

### SkillTrainer (`skilltrainer/`)
Universal structured practice system. Mobile-first web app using localStorage.
Live page: `/projects/skilltrainer`

### FreshPrep (`freshprep/`)
Meal prep execution system, a working Android app.
Live page: `/projects/freshprep`
Documentation: placeholder, to be filled.

### Brobot
Accountability buddy, an Android app. Page: `/projects/brobot`. Facts come from the Brobot repo.

### No Trouble
Guided troubleshooting for support agents, a live web app. Page: `/projects/no-trouble`. Facts come from the No Trouble repo.

### Hub
One list of the day from four other apps, an Android and web app. Page: `/projects/hub`. Facts come from the Hub repo.

### Privacy Controls
Privacy and security work across the five connected apps. Page: `/projects/privacy`. It isn't on Home's list. Facts come from the apps' repos, mostly the Hub's migrations and tests. Keep live, built and planned work apart.

## Usage

When updating a case study page, read the relevant markdown files first. The `case-study-narrative.md` file for each project specifically tracks gaps between the current live page and the actual product state.
