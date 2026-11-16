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

Delegation also has a cost. Each subagent works in its own context, so several agents together usually use more effort overall than one agent doing the same job.

The safest way to begin is with work that only reads and reports back: investigating a part of the codebase, reviewing a change, or looking for risks. Several agents changing the same code at once is where most of the trouble starts.

Subagents are most useful when the work can be divided into relatively independent responsibilities.

Their context handling, permissions, available tools, and delegation behavior depend on the agent implementation.