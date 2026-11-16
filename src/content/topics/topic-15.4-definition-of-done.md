### 15.4 Definition of Done

We have acceptance criteria, tests, and evaluations.

But how do we decide that a development task is actually finished?

This is where **Definition of Done (DoD)** becomes useful.

Definition of Done describes the conditions that must be satisfied before work is considered complete.

For example:

```markdown
# Definition of Done

- Implementation is complete.
- Acceptance criteria are satisfied.
- Relevant automated tests pass.
- No known critical regressions remain.
- Documentation is updated where necessary.
- Changes are reviewed.
- Important limitations are reported.
```

Notice the distinction:

Acceptance criteria describe whether a particular feature behaves correctly.

Definition of Done describes the broader conditions for considering the work complete.

For an agent, this is especially useful because we can turn the Definition of Done into explicit instructions.

Instead of simply asking:

"Implement project creation."

We can say:

"Implement project creation and do not consider the task complete until the acceptance criteria and Definition of Done have been satisfied."