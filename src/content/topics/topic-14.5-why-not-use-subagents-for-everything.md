### 14.5 Why not use subagents for everything?

Delegation introduces complexity.

Subagents may:

- Need overlapping context.
- Make conflicting assumptions.
- Modify the same files.
- Produce incompatible implementations.
- Require additional review and integration.

Parallel work is not automatically faster.

The main agent still needs to coordinate, integrate, and verify the results.

Subagents are most useful when the work can be divided into relatively independent responsibilities.

Their context handling, permissions, available tools, and delegation behavior depend on the agent implementation.