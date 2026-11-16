# Part 5 — Organizing Knowledge and Reusable Expertise

## 12. Skills: Teaching the Agent How to Perform a Particular Type of Work

Our project is growing.

We notice that the agent repeatedly performs similar tasks.

For example, whenever we create a new API endpoint, it should:

1. Inspect existing endpoints.
2. Follow the controller conventions.
3. Create or update the service.
4. Add validation.
5. Add tests.
6. Update API documentation.

We could repeat these instructions every time.

But this creates unnecessary repetition.

Instead, we can create a reusable procedure.

This is the idea behind **agent skills**.

A skill is a reusable package of instructions, knowledge, and sometimes supporting resources that helps an agent perform a particular type of task.

A skill might explain:

- How to create an API endpoint.
- How to investigate a bug.
- How to write database migrations.
- How to review a pull request.
- How to implement a frontend component.

For example:

```text
skills/
│
├── create-api-endpoint/
│   └── SKILL.md
│
├── database-migration/
│   └── SKILL.md
│
├── bug-investigation/
│   └── SKILL.md
│
└── code-review/
    └── SKILL.md
```

The API endpoint skill might contain:

```markdown
---
name: create-api-endpoint
description: Use when adding or changing an API endpoint, to follow our conventions for services, controllers, validation, and tests.
---

# Create API Endpoint

## Procedure

1. Inspect existing endpoint conventions.
2. Identify the required business logic.
3. Implement the service layer.
4. Implement the controller.
5. Add request validation.
6. Add authorization checks.
7. Write unit and integration tests.
8. Update API documentation.
9. Run relevant tests.

## Important Rules

- Never bypass authorization.
- Reuse existing validation utilities.
- Keep controllers thin.
- Follow existing response conventions.
```

### How does the agent know which skill to use?

The short description at the top is what the agent sees first. The full instructions are loaded only when the agent decides the skill matches the current task.

This is why skills are different from putting everything in the instruction file. Fifty skills don't fill the agent's context. Only their short descriptions are there until one is needed.

It also means the description matters. A vague description means the agent won't recognize when to use the skill.