### 5.2 Why not put everything in AGENTS.md?

This is an important architectural decision.

Imagine that our application grows.

We now have:

- A frontend.
- A backend.
- A database.
- Payment integration.
- Authentication.
- Reporting.
- Automated tests.

If we put every instruction into one enormous file, the document becomes difficult to maintain.

There is a second, more important problem. Instructions like these are typically loaded into the agent's context at the start of its work. An enormous file takes up space the agent needs for the actual task, and the rules that matter most get lost among the ones that rarely apply.

Remember the desk from the context window: the more we pile on it, the harder it is to find what we need.

Instead, we can organize instructions by responsibility.

For example:

```text
task-manager/
│
├── AGENTS.md
│
├── frontend/
│   └── AGENTS.md
│
├── backend/
│   └── AGENTS.md
│
├── database/
│   └── AGENTS.md
│
└── docs/
```

The root instructions contain general rules.

The backend instructions contain backend-specific rules.

The frontend instructions contain frontend-specific rules.

Depending on the agent environment, instructions may be inherited, combined, or loaded according to directory and precedence rules. These behaviors should be checked for the chosen environment.