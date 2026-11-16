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