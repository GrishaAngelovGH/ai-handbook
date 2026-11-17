## 6. Project Documentation: Teaching the Agent About the Application

We have given the agent working rules.

But it still doesn't fully understand the application.

Let's say we ask:

"Implement project deletion."

Should deleting a project also delete all its tasks?

Should it be reversible?

Should the user be asked for confirmation?

What happens if the project contains completed tasks?

These are product and architectural questions.

We need documentation.

A possible documentation structure:


```text
docs/
│
├── product-overview.md
├── requirements.md
├── architecture.md
├── database-design.md
├── api-design.md
├── authentication.md
└── decisions/
    ├── 001-use-postgresql.md
    └── 002-project-ownership.md
```

This is the fuller version, for a project that has grown. A small project can start with just a spec, an instruction file, and a plan. The Agentic Workflow page shows that lighter setup, where the specification is called `SPEC.md`, and file names vary between teams.

Let's understand why these documents exist.

### Product overview

Explains what the application is, who uses it, and what problem it solves.

### Requirements

Explains what the application should do.

### Architecture

Explains how the application is structured and how its parts communicate.

### Database design

Explains entities, relationships, constraints, and data ownership.

### API design

Explains available endpoints and expected request and response structures.

### Architecture Decision Records (ADRs)

An ADR records an important architectural decision, its context, the alternatives considered, and the reason for choosing a particular approach.

For example:

"We decided to use PostgreSQL because the application has relational data, clear ownership relationships, and transactional requirements."

This becomes valuable when an agent joins the project weeks or months later.

It can understand not only what we built, but why we built it that way.

### Does the agent read the docs folder automatically?

Not necessarily.

Creating a `docs/` folder doesn't mean the agent knows it is there, or reads everything in it. In most environments, the agent only sees what is loaded for it or what it decides to open.

So we need to tell it. In our instruction file we add a short note, for example: the requirements are in `docs/requirements.md`, the architecture is in `docs/architecture.md`, and the reasons behind key decisions are in `docs/decisions/`.

Now, when the agent starts a new feature, it knows where to look.

### What if the project already exists?

Until now we've imagined starting from an empty folder. Often the code already exists, and so does the knowledge about it, which sits in people's heads.

A good first step is to let the agent explore. We might ask it for a high-level overview of the codebase, an explanation of how the backend is structured, or a list of the main parts and how they connect.

Then we read what it says and correct it. The agent can misread code, and we usually know things the code doesn't show: why something was done, what must not change, which parts are being replaced.

What survives the review goes into our instruction file and documentation. A confirmed overview becomes the start of `docs/architecture.md`, and the rules it uncovered become instructions.

From then on, the agent no longer meets the project cold, and neither will the next session.