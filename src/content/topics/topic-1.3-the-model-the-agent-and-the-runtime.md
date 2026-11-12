### 1.3 The model, the agent, and the runtime

Before going further, let's distinguish three related concepts.

**The AI model** is the underlying intelligence that processes information and generates responses or decisions.

**The agent** is the system that uses the model to pursue an objective, potentially across multiple steps and tool interactions.

**The agent runtime** is the software environment that operates the agent.

The runtime typically handles:

- Sending context to the model.
- Receiving model responses.
- Executing requested tools.
- Returning tool results.
- Managing the interaction loop.
- Enforcing permissions and execution limits.
- Coordinating delegated tasks.

Why does this distinction matter?

Because the model itself doesn't independently open your terminal, modify files, or execute database queries.

The surrounding agent environment makes those actions possible.

Think of the model as the decision-making intelligence, the agent as the worker performing the task, and the runtime as the environment coordinating its work.