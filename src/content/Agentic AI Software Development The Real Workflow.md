# Agentic AI Software Development: The Real Workflow

## Overview

Agentic development is a loop of small, verified tasks driven by a few living markdown files, and your time goes mostly into deciding and reviewing, not typing code.

The agent has no memory between sessions, so the files in the repo carry the project's memory: what we are building (SPEC.md), how the agent should behave (AGENTS.md), what to do next (PLAN.md) and what just happened (SESSION-LOG.md). Each stage below produces one of them or builds on them.

A note on file names. The names used here (SPEC.md, AGENTS.md, PLAN.md and SESSION-LOG.md) are conventions, not requirements. The agent reads whatever you point it to, so SPEC.md could just as well be docs/requirements.md. Other tools use their own names, such as spec.md, plan.md and tasks.md, or requirements.md, design.md and tasks.md. The only name tools look for on their own is the instruction file: AGENTS.md, or CLAUDE.md in Claude Code. What matters is the job each file does, which the quick reference at the end summarizes.

The one-line flow:

Brief → agent interview → SPEC.md → AGENTS.md → scaffold + CI → PLAN.md → loop of \[task → plan → implement → test → review → commit → log\] → periodic cleanup.

## Stage 1: Discovery and agent interview

Before any files exist, spend 10 to 30 minutes turning a vague idea into decisions; this is the stage people skip and later pay for.

Write a rough brief first. It only needs four things:

- Who the user is and what problem they have
- The 3 to 5 core things they do in the app
- The stack, if you already have a preference (frontend, backend, database)
- Constraints: hosting, auth, budget, deadline

Then let the agent interview you instead of writing everything up front. A prompt like "Ask me questions one at a time until you can write a spec" surfaces decisions you had not considered: authentication, the data model, error states, offline behavior, what happens on empty screens.

Output of this stage: answers in the chat, ready to be captured in SPEC.md.

## Stage 2: SPEC.md, the source of truth for what

SPEC.md records what you are building and why, so that every later prompt can point at it instead of re-explaining.

Suggested contents:

- **Goals:** the outcomes the app must deliver
- **Non-goals:** what you are explicitly not building; agents tend to over-build, so this section earns its keep
- **User flows:** step-by-step how a user accomplishes each core task
- **Screens:** the list of screens and what each one shows
- **Data entities:** the main objects and how they relate
- **Open questions:** decisions still pending

Keep it about *what*, not *how*. Technical conventions belong in AGENTS.md. When direction changes later, update SPEC.md first and the code second.

## Stage 3: AGENTS.md, the standing instructions

AGENTS.md (or CLAUDE.md, depending on your tool) is the short operating manual the agent reads at the start of every session; keep it operational and lean, not a copy of the spec.

What belongs in it:

- Stack, versions and directory layout
- Commands: how to run, test, lint and build
- Code conventions and things the agent must not do
- Commit message format and branching rules
- Workflow rules, for example "run tests before declaring a task done" and "append to SESSION-LOG.md after each feature"

How to produce it:

1. Give the agent the SPEC.md and the chosen stack, and ask it to draft AGENTS.md.
2. Edit the draft by hand, adding your own rules (commit style, SESSION-LOG habit).
3. Revisit it whenever the agent repeats a mistake, and trim it regularly. A bloated file gets ignored or contradicts itself.

**Rules versus enforcement.** A rule in markdown is a suggestion; a linter, formatter, pre-commit hook, test or CI check is a guarantee. If tooling can enforce something (formatting, commit message lint, type checks), put it in tooling and mention only the command in AGENTS.md.

## Stage 4: Scaffold and CI, a human-reviewed baseline

Everything the agent builds later sits on this skeleton, so generate it first and review it more carefully than any later change.

Ask the agent to produce:

- Repository init, folder structure and tooling configuration
- A hello-world that actually runs (frontend and backend, if both)
- One passing test, wired into a test command
- Lint and format setup
- A CI workflow that runs tests and lint on every push

Check that you can run, test and build with the exact commands listed in AGENTS.md, then commit. This commit is your known-good starting point to return to if a later session goes badly.

## Stage 5: PLAN.md, phases and tasks

PLAN.md breaks the spec into phases of small tasks, each with acceptance criteria, so every agent session has a clear, checkable target.

Rules for a good plan:

- **Phase 1 is a thin vertical slice:** one flow working end to end (UI, API, database), not "all the backend, then all the frontend." Vertical slices expose integration problems early.
- **Each task fits one session:** small enough to implement and verify in a single sitting.
- **Every task has acceptance criteria:** for example, "user can create an item, it persists after refresh, test X passes."
- **Order by dependency and risk:** put the uncertain or hard parts early, polish late.
- **Use checkboxes:** `- [ ]` items the agent can tick off as it finishes.

Where the plan lives is a preference:

|  | PLAN.md in the repo | GitHub Issues |
| --- | --- | --- |
| Best for | Solo work, one agent at a time | Teams, parallel agents, PR linking |
| Agent access | Reads and edits it directly | Needs the GitHub CLI or integration |
| Overhead | Very low | Higher, but better tracking |

A common hybrid: keep PLAN.md as the overview, and create one issue per task when you are ready to execute it.

## Stage 6: The execution loop

The loop is where most of the time goes, and its rule is simple: nothing is committed until you have reviewed it.

&#91;embedded content: execution loop · 5 steps, 2 decisions\]

A rejected plan goes back to the agent for revision, a rejected diff goes back for fixes, and an approved diff is committed before the next task starts in a fresh session.

For each task:

1. **Point the agent at the task**, for example "implement task 2.1 from PLAN.md."
2. **Ask for a short plan first** on anything non-trivial, and approve it before any code is written (plan mode helps here).
3. **Let the agent implement,** run tests and lint, and fix its own failures.
4. **Review the diff.** This is the real bottleneck and should not be skipped.
5. **Run the app yourself** and check the behavior, not just the tests.
6. **Commit small:** one task per commit or pull request, following the format in AGENTS.md.
7. **Update the files:** tick the task in PLAN.md and append an entry to SESSION-LOG.md.
8. **Start fresh** for the next task, by clearing the context or opening a new session.

**Why SESSION-LOG.md matters.** It is a handoff note so a fresh agent session can pick up where the last one stopped. Keep each entry to a few lines: what was done, decisions made, what is next, and known issues.

## Worked example: a small inventory app

To make the stages concrete, here is how they would look for a small inventory app for a shop, from an empty folder to the first finished feature. The stack and details are invented for illustration; your own choices will differ.

### The brief (Stage 1)

You start by writing a few lines, nothing polished:

```markdown
A small web app for a one-person shop to track stock.
Users: the shop owner, on a laptop, sometimes on a phone.
Core actions: add a product, record stock coming in or going out,
see what is low on stock, search products.
Stack idea: React + TypeScript frontend, Node API, SQLite database.
Constraints: runs on a cheap VPS, single user, no payments.
```

Then you ask the agent to interview you: "Ask me questions one at a time until you can write a spec for this." A typical exchange surfaces decisions you had not made:

| Agent asks | Your answer | Why it matters |
| --- | --- | --- |
| Does the owner need to log in? | Yes, one password, no accounts | Auth scope stays minimal |
| Is stock tracked per product or per variant (size, color)? | Per product only | Keeps the data model simple |
| Should stock changes be history, or just a number? | History: every in and out is recorded | Affects the database design |
| What counts as "low stock"? | Per-product threshold set by the owner | Adds a field and a screen filter |
| Can stock go negative? | No, block it with an error | Defines an error state |

None of these were in the brief, and each would otherwise have been a silent guess by the agent.

### SPEC.md (Stage 2)

The interview answers become SPEC.md. An excerpt for this app:

```markdown
# Inventory App: Spec

## Goals
- Owner can see current stock for every product at a glance
- Every stock change is recorded with a date and a reason
- Low-stock products are easy to find

## Non-goals
- Multiple users or roles
- Product variants, barcodes, suppliers, purchase orders
- Payments or invoicing
- Native mobile app (responsive web only)

## User flows
1. Add product: name, SKU, low-stock threshold -> appears in the list
2. Receive stock: pick product, enter quantity -> stock increases, movement logged
3. Remove stock: pick product, quantity, reason -> stock decreases; blocked if it would go below zero
4. Find low stock: filter the list to products at or below threshold

## Screens
- Login
- Product list (search, low-stock filter)
- Product detail (current stock, movement history, adjust stock)
- Add/edit product

## Data
- Product: id, name, sku (unique), low_stock_threshold
- StockMovement: id, product_id, quantity_change, reason, created_at
- Current stock = sum of a product's movements

## Open questions
- Export to CSV: needed in v1?
```

Notice the non-goals: without them, an agent is likely to add suppliers, barcodes and user roles on its own.

### AGENTS.md (Stage 3)

You give the agent SPEC.md plus the stack, let it draft AGENTS.md, then edit by hand to add your own rules. The result stays short:

```markdown
# AGENTS.md

## Project
Inventory app for a one-person shop. Read SPEC.md for what to build
and PLAN.md for what to do next. Do not build anything listed as a non-goal.

## Stack
- web/: React 18 + TypeScript + Vite
- api/: Node 22 + Fastify + TypeScript
- Database: SQLite via better-sqlite3, migrations in api/migrations/
- Tests: Vitest (both packages)

## Commands
- Install: npm install
- Dev: npm run dev (web on :5173, api on :3000)
- Test: npm test
- Lint and typecheck: npm run check

## Conventions
- Validate all API input with zod schemas
- Stock is never stored as a number; it is the sum of StockMovement rows
- No new dependencies without asking

## Workflow
- Work on one PLAN.md task at a time; stop when its acceptance criteria pass
- Before saying a task is done: npm test and npm run check must pass
- For non-trivial tasks, propose a short plan and wait for approval
- After each task: tick it in PLAN.md and append an entry to SESSION-LOG.md

## Commits
- Format: type(scope): summary, for example feat(api): add stock movement endpoint
- Types: feat, fix, test, refactor, docs, chore
- One task per commit; summary in imperative mood, under 72 characters

## SESSION-LOG.md entry format
- Date, task id, what was done
- Decisions made and why
- Known issues
- Next task
```

Two details are worth noticing. The commands let the agent verify its own work, and the "stock is a sum of movements" line is a decision from the interview that the agent would otherwise be free to break. Formatting rules are left out on purpose: a formatter and the `npm run check` command enforce those.

### Scaffold and PLAN.md (Stages 4 and 5)

The agent generates the skeleton; you check that every command in AGENTS.md works, then commit. After this step the folder looks like this:

```text
inventory/
  AGENTS.md
  SPEC.md
  PLAN.md
  SESSION-LOG.md
  package.json          (npm workspaces: web, api)
  .github/workflows/ci.yml
  api/
    src/server.ts       (GET /health returns ok)
    src/server.test.ts  (one passing test)
    migrations/
  web/
    src/App.tsx         (renders "Inventory")
    src/App.test.tsx    (one passing test)
```

The commit is "chore: scaffold project with CI", and it is your known-good point to return to.

Then PLAN.md. Phase 1 is a vertical slice through the whole stack, so the riskiest wiring is proven before any breadth is added:

```markdown
# PLAN.md

## Phase 1: Thin vertical slice (products, end to end)
- [ ] 1.1 Products table and migration; POST /products and GET /products
  Done when: tests cover create, list and duplicate-SKU rejection
- [ ] 1.2 Product list screen reads from the API and shows rows
  Done when: a product created via the API appears after page refresh
- [ ] 1.3 Add-product form on the web
  Done when: submitting creates a product, validation errors are shown

## Phase 2: Stock movements
- [ ] 2.1 StockMovement table; POST /products/:id/movements; stock = sum
  Done when: tests cover receive, remove, and rejecting negative stock
- [ ] 2.2 Product detail screen with current stock and movement history
- [ ] 2.3 Receive and remove stock forms
  Done when: stock on the list screen updates after a movement

## Phase 3: Low stock and search
- [ ] 3.1 Threshold field on add/edit product
- [ ] 3.2 Low-stock filter and name/SKU search on the list screen

## Phase 4: Access
- [ ] 4.1 Single-password login; protect all API routes

## Phase 5: Cleanup
- [ ] 5.1 Review pass: duplication, dead code, missing tests
```

Three things follow the guidance from Stage 5: Phase 1 touches database, API and UI, each task has a "done when" line the agent can check, and the unsure part (the stock model) comes early in Phase 2 while login, which is well understood, comes late. If you later want to run tasks in parallel or work with others, each line becomes a GitHub issue with the same text.

### One loop iteration (Stage 6)

Suppose Phase 1 is done and committed. Here is task 2.1, the stock model, from start to finish. The agent's replies are shortened for illustration.

**1. You open a fresh session and point at the task.**

```text
Read AGENTS.md, SESSION-LOG.md and PLAN.md. Propose a short plan for
task 2.1. Do not write code yet.
```

The session log is what tells the new session where things stand:

```markdown
## dd-mm-yyyy hh:mm:ss, tasks 1.1 to 1.3
- Done: products table, POST/GET /products, list screen, add form
- Decision: SKU uniqueness enforced in the database, not only in code
- Known issue: list screen has no empty state yet
- Next: 2.1 stock movements
```

**2. The agent proposes a plan.**

```text
1. Migration 002: stock_movements (id, product_id, quantity_change,
   reason, created_at), foreign key to products
2. Query helper: current stock = SUM(quantity_change) per product
3. POST /products/:id/movements with zod validation
4. Reject a movement if it would make stock negative (HTTP 409)
5. Tests: receive, remove, remove too much, unknown product
```

You check it against the spec. It matches, so you approve. If it had proposed a `current_stock` column on the products table, you would reject it here, because AGENTS.md says stock is derived. A wrong plan costs one message to fix; wrong code costs a review and a rewrite.

**3. The agent implements and verifies.** It writes the migration, endpoint and tests, runs `npm test` and `npm run check`, fixes a failing test on its own, and reports the commands pass.

**4. You review the diff and run the app.** This is where your time goes. You read the changes, and you notice that the negative-stock check and the insert are two separate steps, so stock could still go negative if anything changed between them. You ask for both to run in one database transaction, plus a test for it. The agent fixes it.

**5. You commit and update the files.**

```text
feat(api): add stock movements with negative-stock check
```

The agent ticks task 2.1 in PLAN.md and appends to the log:

```markdown
## dd-mm-yyyy hh:mm:ss, task 2.1
- Done: stock_movements migration, POST /products/:id/movements,
  stock derived as sum of movements
- Decision: negative-stock check and insert run in one transaction,
  after review found they were two separate steps
- Known issue: none
- Next: 2.2 product detail screen
```

**6. You close the session** and start a fresh one for task 2.2, which begins by reading those files. Nothing about the previous conversation is needed.

What this example shows about the process: each file did a specific job (the spec constrained the plan, AGENTS.md supplied the commands and the stock rule, PLAN.md defined "done," the log carried the handoff), and the most valuable catch, the gap between the check and the insert, came from you reading the diff, not from the agent.

## Reality checks and maintenance habits

The process above is the clean version; in practice, expect the following.

- **Specs and plans will change.** Treat them as living documents. When you change direction, update the document first, then the code.
- **Repeated mistakes mean a missing rule or test.** If the agent errs the same way twice, add a line to AGENTS.md, a lint rule or a test, instead of re-explaining in chat.
- **Tests are the main safety net.** Ask for tests alongside every feature; agents can silently break earlier work.
- **Review is the bottleneck, and the part not to skip.** Read every diff and run the app yourself before committing.
- **Fresh sessions beat long ones.** Long conversations degrade; start clean for each task and let the files carry the memory.
- **Agent code accumulates cruft.** Schedule periodic cleanup passes: ask for a review of duplication, dead code and inconsistencies, then fix them in their own commits.
- **Commit small and often.** One task per commit or pull request makes reverting cheap when a session goes sideways.

## Quick reference

| File | Answers | Written | Updated | Needed? |
| --- | --- | --- | --- | --- |
| SPEC.md | What are we building, and what are we not? | After the agent interview | When direction changes | Essential |
| AGENTS.md (or CLAUDE.md) | How should the agent work here? | After the spec, drafted by the agent and edited by you | When the agent repeats a mistake | Essential |
| Design doc (for example docs/architecture.md) | How is the system structured? | Before or during the scaffold | When the structure changes | Optional |
| PLAN.md | What is the work, in what order? (the task list; some tools call this tasks.md) | After the scaffold is committed | Ticked off after each task | Essential |
| SESSION-LOG.md | What just happened, and what is next? | After the first task | Appended after every task | Strongly recommended |
| Decisions log (for example docs/decisions/) | Why did we choose this, and what did we reject? | Whenever a real choice is made | New entries added, old ones never rewritten | Optional |

Starting checklist for a new project:

- Write the rough brief (users, core actions, stack, constraints)
- Run the agent interview and capture the answers in SPEC.md
- Draft and hand-edit AGENTS.md, including commit and SESSION-LOG rules
- Scaffold the project, add CI, review, and commit
- Write PLAN.md with a vertical-slice Phase 1 and acceptance criteria
- Run the task loop, reviewing every diff
- Schedule a cleanup and review pass every few tasks
