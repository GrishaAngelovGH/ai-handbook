### 12.2 Hooks: Automatically Enforcing Part of the Workflow

There is another related concept worth understanding: **hooks**.

Some agent environments allow developers to configure actions that execute automatically at specific points in the agent workflow.

For example:

- Before a command is executed.
- After a file is modified.
- Before a task is completed.
- When an agent finishes a particular operation.

A hook might:

- Run a formatter after a file changes.
- Check whether a command is allowed.
- Prevent modifications to protected files.
- Run automated validation.
- Record an activity in a log.

Consider the difference:

A skill tells the agent:

"Whenever you implement an API endpoint, run the relevant tests."

A hook can automatically execute a configured test or validation command when a particular event occurs.

The skill provides reusable knowledge and procedure.

The hook provides an automatically triggered action.

There is an important difference in reliability.

Instructions and skills are requests. The agent usually follows them, but it can forget, misread, or decide they don't apply. A hook is not a request. When the event happens, it runs.

So when something must happen every time, such as formatting files or blocking edits to protected files, a hook is a safer choice than hoping the agent remembers.

Hooks are environment-specific, and not every agent supports the same events or configuration options.