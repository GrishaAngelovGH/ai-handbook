### 7.1 Planning: Who Creates the Plan?

Planning means deciding what needs to be done and in which order.

There are several ways to approach it.

**Option 1: The developer creates the plan manually.**

This is useful when the developer already understands the implementation and wants precise control.

**Option 2: The developer asks the agent to propose a plan.**

For example:

"Inspect the existing project and prepare an implementation plan for project management. Do not modify any files yet."

The agent investigates the codebase, identifies relevant components, and proposes steps.

**Option 3: Use Plan Mode, when available.**

Some agent development environments provide a dedicated capability commonly called **Plan Mode**.

In this mode, the agent focuses on understanding the task, investigating the project, identifying dependencies, and proposing an implementation plan before making changes.

The developer can review the proposed plan, request adjustments, and then allow implementation to begin.

Not every agent environment has a dedicated Plan Mode, and the exact behavior varies between tools.

The underlying principle is the same: separate understanding and planning from implementation when the task is complex enough to justify it.