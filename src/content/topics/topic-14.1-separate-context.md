### 14.1 Separate context: One of the biggest benefits

There is an important detail about subagents that deserves special attention.

Subagents can have their own separate context windows.

Imagine that our main agent is responsible for implementing authentication.

It delegates backend investigation to a subagent.

The backend subagent might need to:

- Inspect 30 source files.
- Read database models.
- Examine existing services.
- Investigate middleware.
- Review API conventions.
- Read several test files.

All this investigation produces information that is useful for the backend task.

But does the main agent need every detail?

Probably not.

The backend subagent can perform its investigation in its own context and return a concise summary containing:

- Relevant files.
- Existing implementation patterns.
- Recommended changes.
- Important constraints.
- Potential problems.

The main agent receives the result without necessarily having to process the entire investigation history.

This helps keep the main agent's context focused on the overall objective.