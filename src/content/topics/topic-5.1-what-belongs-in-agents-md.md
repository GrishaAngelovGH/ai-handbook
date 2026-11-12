### 5.1 What belongs in AGENTS.md?

For our task management application, we could start with:

markdown

```markdown
# Project Instructions

## Project Overview

This is a task management application.
Users can create projects and manage tasks
within those projects.

## Technology

- TypeScript
- React
- Node.js
- PostgreSQL

## Architecture

- Keep business logic in the service layer.
- Controllers should handle HTTP requests.
- Database access should go through repositories.
- Reuse existing components whenever possible.

## Coding Standards

- Use TypeScript strict mode.
- Prefer small, focused functions.
- Follow existing naming conventions.
- Avoid unnecessary dependencies.

## Testing

- Write tests for new business logic.
- Run relevant tests after changing code.
- Fix regressions before considering a task complete.

## Working Rules

- Inspect existing code before modifying it.
- Do not replace existing architecture without discussion.
- Ask before introducing major dependencies.
- Explain important architectural decisions.
```

Now the agent has a consistent set of instructions.

We don't need to repeat these rules every time we ask it to implement something.