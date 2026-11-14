## 10. MCP: Connecting Agents to External Systems

Our application now needs another capability.

We want the agent to interact with our project management system.

For example, perhaps we use an external issue tracker.

We would like the agent to:

- Read open issues.
- Create a development task.
- Update an issue's status.
- Retrieve information about a pull request.

We could implement a custom integration directly into our agent environment.

But imagine that we want several different AI clients to access the same systems.

We don't want to build a completely different integration for every client.

This is where **MCP (Model Context Protocol)** becomes relevant.