### 3.2 Context is not the same as memory

These terms are related, but they are not identical.

**Context** is the information currently available to the model.

**Memory** is information retained for possible use later.

For example:

- Context: We are currently implementing the task creation API.
- Memory: The application uses PostgreSQL and requires every database access to go through the repository layer.

Memory can be stored in files, databases, summaries, or other mechanisms, depending on the agent system.

The agent may retrieve relevant memories and include them in its current context.