### 10.3 A practical example

Imagine we have an MCP server connected to our issue tracker.

The agent receives this request:

"Find the highest-priority open issues and implement the simplest one."

The workflow could be:

1. The agent discovers the available issue-tracker tools.
2. It calls the tool to retrieve open issues.
3. The MCP server communicates with the issue tracker.
4. The server returns the results.
5. The agent evaluates the issues.
6. It chooses an appropriate task.
7. It inspects the codebase and implements the feature.

Notice something important.

MCP does not make the agent intelligent.

It does not decide which issue to implement.

It provides a standardized way to access external capabilities.

The agent still interprets the information and decides what to do.