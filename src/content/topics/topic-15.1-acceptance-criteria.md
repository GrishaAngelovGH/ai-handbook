### 15.1 Acceptance criteria

Acceptance criteria define the conditions that must be satisfied for a task to be considered complete.

For project deletion:

```markdown
# Acceptance Criteria

- Only the project owner can delete a project.
- Unauthenticated users cannot delete projects.
- Deleting a project follows the defined task-retention policy.
- Invalid project IDs return an appropriate error.
- The operation is covered by automated tests.
```

These criteria give the agent something concrete to verify.