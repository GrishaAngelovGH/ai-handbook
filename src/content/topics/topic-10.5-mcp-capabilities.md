### 10.5 MCP capabilities

MCP supports several important concepts:

- **Tools:** Actions the model can invoke.
- **Resources:** Data and contextual information that can be exposed to the AI application.
- **Prompts:** Reusable prompt templates exposed by a server.

For example:

| MCP capability | Example |
| --- | --- |
| Tool | Create an issue |
| Resource | Read project documentation |
| Prompt | Generate a bug report |

These capabilities help connect AI agents to the systems where actual development work happens.

Connecting a server isn't free, though.

Each server tells the agent what it can do, and those descriptions take up space in the context window. Ten servers connected "just in case" can crowd out the information the agent needs for the actual task.

An MCP server is also software that acts on our behalf. A server from an unknown source could expose sensitive data or behave in ways we didn't expect.

So the same principles apply as before: connect only what the work needs, and trust only servers whose source we know.