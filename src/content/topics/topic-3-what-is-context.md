# Part 2 — Context: Giving the Agent an Understanding of the Project

## 3. What Is Context?

Imagine that you hire a new developer.

You tell them:

"Please implement the task creation functionality."

They ask:

"Where should I put the code?"

"What database do we use?"

"How are API endpoints structured?"

"Do we already have authentication?"

"What should happen if a user tries to create a task in another user's project?"

These are reasonable questions.

Without answers, the developer must make assumptions.

An AI agent faces the same problem.

In AI systems, **context** refers to the information available to the model when it generates its next response or decides what action to take.

Context can include:

- Your current conversation.
- The original task or objective.
- Project documentation.
- Source code.
- Configuration files.
- Previous tool results.
- Error messages.
- Relevant architectural decisions.
- Instructions about how to work.

Context is not necessarily permanent memory. It is the information available at a particular point in the agent's work.