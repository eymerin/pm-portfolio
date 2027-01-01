---
type: index
---

# Case Study Documentation

Detailed product data for each case study. These files are the source of truth for implementing and updating the portfolio case study pages.

## The format every case study follows

FreshPrep and MakePerfect set the format. Read both pages before writing or changing one, and copy their markup.

| # | Section | What it does |
|---|---|---|
| 1 | Hero | Name, what it does and for whom, three cited numbers, a button to the demos |
| 2 | Problem | The user's problem as a headline, four ways it shows up |
| 3 | Market | The gap, how it was validated, the first target user |
| 4 | Insight | The one idea behind the design, and the harder problem |
| 5 | Business case | The one metric the design centers on, a model labeled as a model, decisions mapped to metrics |
| 6 | Demos | Four working demos, each with a problem and a decision |
| 7 | Decisions | "What I chose and why," each with its tradeoff |
| 8 | Scope | What shipped, what didn't, what changed during build |
| 9 | Metrics | What I'd measure, with a hypothesis, then revenue paths |
| 10 | Next | Priorities, and what building it taught me |

- Lead with the product and the user's problem. Mistakes go in section 8, in a line or two.
- Cite every outside number with its source and year. Label anything modeled.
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
Meal prep execution system. Shipped as an Android app.
Live page: `/projects/freshprep`
Documentation: placeholder, to be filled.

### Brobot
Accountability buddy, an Android app. Page: `/projects/brobot`. Facts come from the Brobot repo.

### No Trouble
Guided troubleshooting for support agents, a live web app. Page: `/projects/no-trouble`. Facts come from the No Trouble repo.

### Hub
One list of the day from four other apps, an Android and web app. Page: `/projects/hub`. Facts come from the Hub repo.

## Usage

When updating a case study page, read the relevant markdown files first. The `case-study-narrative.md` file for each project specifically tracks gaps between the current live page and the actual product state.
