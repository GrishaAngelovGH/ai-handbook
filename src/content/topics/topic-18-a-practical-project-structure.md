## 18. A Practical Project Structure

After introducing these concepts, our project might look something like this:


```text
task-manager/
│
├── AGENTS.md
│
├── docs/
│   ├── product-overview.md
│   ├── requirements.md
│   ├── architecture.md
│   ├── database-design.md
│   ├── api-design.md
│   │
│   ├── decisions/
│   │   ├── 001-use-postgresql.md
│   │   └── 002-project-ownership.md
│   │
│   └── plans/
│       ├── authentication.md
│       └── project-management.md
│
├── frontend/
│   ├── AGENTS.md
│   └── src/
│
├── backend/
│   ├── AGENTS.md
│   └── src/
│
├── database/
│   └── migrations/
│
├── skills/
│   ├── create-api-endpoint/
│   │   └── SKILL.md
│   │
│   ├── bug-investigation/
│   │   └── SKILL.md
│   │
│   └── code-review/
│       └── SKILL.md
│
├── tests/
│
└── README.md
```

This is an illustrative structure, not a mandatory standard.

You don't need every directory or file on day one.

Start small and introduce additional organization when the project needs it.