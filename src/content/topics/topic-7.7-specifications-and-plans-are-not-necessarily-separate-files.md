### 7.7 Specifications and plans are not necessarily separate files

For small projects, a short feature specification might be enough.

For larger projects, we may want separate documents:

text

```text
docs/
│
├── requirements/
│   ├── authentication.md
│   ├── projects.md
│   └── tasks.md
│
└── plans/
    ├── authentication-implementation.md
    ├── projects-implementation.md
    └── tasks-implementation.md
```

The specification describes what should happen.

The plan describes how we intend to make it happen.

Keeping them separate helps us change implementation details without losing sight of the original requirements.