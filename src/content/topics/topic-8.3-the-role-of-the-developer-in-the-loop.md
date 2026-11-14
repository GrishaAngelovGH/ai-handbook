### 8.3 The role of the developer in the loop

If the runtime manages the technical execution loop, what does the developer actually do?

The developer designs the conditions under which the loop produces good results.

This includes:

- Providing clear objectives.
- Supplying relevant context.
- Establishing acceptance criteria.
- Making tools available.
- Defining permissions.
- Providing automated tests.
- Setting constraints.
- Reviewing important decisions.

The developer can also explicitly describe the desired workflow.

For example:

```text
Implement the feature according to the specification.

Before changing files:
- Inspect the existing implementation.
- Identify relevant dependencies.
- Prepare an implementation plan.

During implementation:
- Follow the project instructions.
- Reuse existing components.
- Keep changes focused.

After implementation:
- Run the relevant tests.
- Investigate any failures.
- Fix issues and rerun the tests.
- Report what was changed and what was verified.
```

The prompt establishes expectations.

The runtime handles the actual tool interactions.