### 3.1 Context window

An AI model has a limited amount of information it can consider in one interaction.

This capacity is called the **context window**.

The window is measured in **tokens**: small pieces of text, roughly a short word or part of a word. Everything the model sees counts toward the limit, including:

- Your messages and the agent's replies.
- Project instructions such as AGENTS.md.
- Every file the agent reads.
- Every tool result, such as test output or command logs.
- Tool and integration definitions.

Think of it as the developer's working desk.

You can put documentation, code, requirements, and notes on the desk. The developer can use the information while working.

But the desk has limited space.

If you put everything on it, several problems can occur:

- Important information becomes harder to locate.
- Unnecessary information consumes available capacity.
- Relevant details may no longer fit.
- The model may lose track of earlier details as a conversation grows.

This is why giving an agent more information is not automatically better.

The goal is to give it the right information at the right time.