# Part 7 — Bringing Everything Together: Building the Application

## 17. Our Complete AI-Assisted Development Workflow

We have now introduced the major concepts.

Let's put them into one practical process.

Imagine we are starting a new application today.

We will follow a sequence that can be reused for many different software projects.

Not every step happens in order, or only once. It helps to think of the steps in four groups:

- **Steps 1 to 5: Setup.** We do these once, at the start of the project.
- **Steps 6 to 8 and 13: The feature cycle.** We repeat these for every feature: plan, implement, verify, review.
- **Steps 9 to 12: Capabilities.** Tools, skills, retrieval, and subagents are added when the project needs them, not all at once. Basic tools such as the terminal and Git are needed from the start.
- **Step 14: Delivery and maintenance.** We return to this regularly as the project lives on.

### Step 1: Define the product

Before writing code, describe the application.

Questions:

- What problem are we solving?
- Who are the users?
- What are the main features?
- What is the initial scope?
- What does success look like?

This is the product intent.

It might start as a conversation, a short document, or a collection of notes.

Deliverable:

`docs/product-overview.md`

### Step 2: Collaboratively define the requirements

Ask the agent to help turn the initial product idea into structured requirements.

The agent can:

- Ask clarifying questions.
- Identify missing requirements.
- Suggest edge cases.
- Identify dependencies.
- Prepare acceptance criteria.

The developer reviews and confirms the resulting specification.

Deliverable:

`docs/requirements.md`

The important point is that the developer owns the intended product behavior, while the agent can help formalize it.

### Step 3: Define the architecture

Decide how the application will be structured.

For example:

- Frontend.
- Backend.
- Database.
- Authentication.
- API boundaries.
- Testing strategy.

The agent can investigate alternatives and propose an architecture.

The developer reviews significant architectural decisions.

Deliverable:

`docs/architecture.md`

### Step 4: Create project instructions

Create AGENTS.md or the equivalent instruction mechanism supported by the chosen development environment.

Explain:

- How the agent should work.
- Which conventions it should follow.
- What architectural constraints exist.
- How to run tests.
- Which actions require approval.

Deliverable:

`AGENTS.md`

### Step 5: Initialize the project

Ask the agent to inspect the current environment and prepare the initial project structure.

Don't immediately ask it to implement the entire application.

First, verify that:

- The project structure makes sense.
- Dependencies are appropriate.
- Development commands work.
- Tests can run.
- Documentation is accessible.
- Git is initialized and changes can be reviewed.

### Step 6: Plan the first feature

Choose a small feature.

For example, user registration.

Ask the agent to investigate the project and propose an implementation plan.

Use Plan Mode if the environment supports it.

Review the plan before allowing significant changes.

For simple tasks, this phase can be brief.

### Step 7: Implement one feature at a time

Provide:

- The task.
- Relevant requirements.
- Relevant documentation.
- Acceptance criteria.
- Any applicable skills or instructions.

Ask the agent to inspect, plan, implement, and verify.

### Step 8: Use the development loop

For each feature:

1. Understand.
2. Plan.
3. Implement.
4. Run tests.
5. Inspect results.
6. Correct problems.
7. Verify completion.

The agent runtime manages the tool execution cycle.

The developer provides the requirements, constraints, tools, and verification conditions that make the cycle effective.

Do not treat generated code as finished code.

### Step 9: Introduce tools and integrations

As needed, provide access to:

- Terminal.
- Git.
- Browser.
- Database.
- Issue tracker.
- Documentation systems.
- External APIs.

Use MCP when a standardized protocol for connecting AI applications to external capabilities is useful.

### Step 10: Introduce reusable skills and hooks

When the same workflow appears repeatedly, document it as a reusable procedure.

Examples:

- API development.
- Database migrations.
- Bug investigation.
- Code review.
- Test generation.

Introduce hooks when automatic actions or checks should happen at specific points in the agent workflow.

### Step 11: Use retrieval when knowledge grows

For a small application, direct code search and documentation inspection may be enough.

For larger knowledge sources, introduce retrieval mechanisms.

These might be provided by the development environment, exposed through integrations, or implemented as a dedicated RAG system.

Don't introduce a complex retrieval architecture until the project actually needs it.

### Step 12: Delegate when useful

When work can be separated into independent responsibilities, consider using subagents.

For example:

- Backend implementation.
- Frontend implementation.
- Security review.
- Test investigation.

Remember that separate contexts can help prevent the main agent from accumulating unnecessary investigation details.

Review and integrate the results.

### Step 13: Review and integrate

Review the changes.

Check:

- Correctness.
- Security.
- Architecture.
- Maintainability.
- Test coverage.
- Documentation.
- Git diffs.

Use human approval for important decisions.

Keep each feature on its own branch, and commit in small steps. If the agent takes a wrong turn, we can go back to the last good point without losing everything.

Before changes are merged, automated checks such as tests, linting, and type checking should run on their own, without relying on anyone to remember them. The agent's work and the human's review are both safer with that automatic gate in place.

### Step 14: Deliver and maintain

After implementation:

- Update documentation.
- Record important architectural decisions.
- Commit verified changes.
- Review outstanding issues.
- Monitor application behavior.
- Improve instructions and workflows based on experience.

The process repeats.