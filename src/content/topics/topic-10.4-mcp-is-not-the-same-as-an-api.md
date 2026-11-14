### 10.4 MCP is not the same as an API

An API exposes functionality through an interface.

MCP is a protocol that defines a standardized way for AI applications to discover and interact with capabilities.

An MCP server may itself communicate with an ordinary REST API, a database, or another service.

For example:


```text
AI Agent
   |
   v
MCP Client
   |
   v
MCP Server
   |
   v
Issue Tracker API
   |
   v
Issue Tracker
```

The agent doesn't necessarily need to understand the issue tracker's internal API.

It interacts through the capabilities exposed by the MCP server.