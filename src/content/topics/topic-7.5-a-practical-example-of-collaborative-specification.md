### 7.5 A practical example of collaborative specification

Imagine we tell the agent:

"I want users to create projects."

The agent might respond:

"Should projects have a name and description? Can users share projects? Can a user belong to multiple projects? What should happen when a project is deleted?"

We answer these questions.

The agent then prepares a specification:

markdown

```markdown
# Feature: Create Project

## Goal

Allow an authenticated user to create a project.

## Requirements

- A project must have a name.
- A project can have an optional description.
- A project belongs to exactly one user.
- Project names cannot be empty.
- Only authenticated users can create projects.

## Acceptance Criteria

- A valid project can be created.
- The project is associated with the current user.
- Invalid input returns a validation error.
- Unauthenticated requests are rejected.
- A user cannot create a project for another user.
```

We review the specification and confirm that it represents what we want.

Only then do we move to implementation planning.