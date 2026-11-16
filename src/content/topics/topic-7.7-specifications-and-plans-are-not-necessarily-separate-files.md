### 7.7 Specifications and plans are not necessarily separate files

For small projects, a short feature specification might be enough.

For larger projects, we may want separate documents.

Earlier, our requirements lived in a single `requirements.md`. As the project grows, that file can be split into one document per feature:

```text
docs/
│
├── requirements/
│   ├── authentication.md
│   ├── projects.md
│   └── tasks.md
│
└── plans/
    ├── authentication.md
    ├── projects.md
    └── tasks.md
```

The specification describes what should happen.

The plan describes how we intend to make it happen.

Keeping them separate helps us change implementation details without losing sight of the original requirements.