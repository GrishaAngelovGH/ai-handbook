### 3.3 Context compaction: What happens when the desk gets full?

Imagine that our agent has been working on the application for several hours.

It has:

- Inspected dozens of files.
- Implemented several features.
- Encountered errors.
- Run tests.
- Discussed architectural decisions.
- Received multiple tool results.

All this information contributes to its working context.

Eventually, the context window may become crowded.

Some agent environments handle this through a process called **context compaction**.

Compaction means summarizing or reducing earlier conversation and interaction history while preserving information considered important for continuing the task.

For example, instead of retaining every detail of a debugging session, the agent might retain:

- Authentication has been implemented.
- The user service was modified.
- Two integration tests initially failed.
- The failures were caused by missing authorization middleware.
- The tests now pass.
- The remaining task is frontend integration.

This allows the agent to continue without carrying every previous interaction in its working context.

However, compaction is not perfect memory.

Some details may be lost or summarized incorrectly.

This is another reason why important decisions should be recorded in project documentation, and why long tasks benefit from clear milestones and checkpoints.

In practice, a few habits help:

- **Start a fresh session for each new task.** Old debugging history in the window only distracts the agent from the new work.
- **Don't rely on compaction to preserve decisions.** Write important decisions into project documentation as you go.
- **Break long work into checkpoints.** Finish and commit one piece, then continue from a clean state.