### 13.3 How do we actually use RAG?

This is where we need to distinguish between using an existing retrieval capability and building our own retrieval system.

There are several approaches.

**Option A: Use retrieval already provided by the development environment**

Some AI environments can search project files, documentation, and connected knowledge sources.

The agent may use file search, code search, or other retrieval capabilities without requiring us to configure a separate RAG system.

For example:

We ask:

"Find where project ownership is validated."

The agent searches the codebase, identifies the relevant service and authorization logic, and reads those files.

This is retrieval in practice, even if it is not a dedicated semantic RAG implementation.

**Option B: Connect an existing knowledge source**

Imagine our company stores documentation in an internal knowledge base.

We can connect that knowledge source through an integration.

The integration might expose a search capability through MCP.

The agent asks the knowledge source for relevant documentation, receives the results, and uses them as context.

In this case, the retrieval system already exists. We are simply making it accessible to the agent.

**Option C: Build our own RAG system**

For a larger application, we might build a dedicated retrieval pipeline.

For example:

```text
Preparing the knowledge (done ahead of time)

Documentation
     |
     v
Document Processing
     |
     v
Chunking
     |
     v
Embedding Model
     |
     v
Vector Database

Using it (each time the agent needs information)

AI Agent asks a question
     |
     v
Retrieval Service
     |
     v
Vector Database
     |
     v
Relevant sections
     |
     v
Returned to the AI Agent as context
```

The agent can query this service whenever it needs additional knowledge.