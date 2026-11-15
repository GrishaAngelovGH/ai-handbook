## 14. Subagents: Delegating Work to Specialized Agents

Our application is becoming larger.

We want to implement authentication.

There are several independent areas of work:

- Database changes.
- Backend authentication.
- Frontend login screens.
- Security review.
- Test coverage.

A single agent can handle everything sequentially.

But some environments support another approach: delegation.

This brings us to **subagents**.

A subagent is an agent assigned a more specific task by another agent.

For example:

```text
                 MAIN AGENT
                      |
        +-------------+-------------+
        |             |             |
        v             v             v
   BACKEND AGENT  FRONTEND AGENT  TEST AGENT
        |             |             |
        v             v             v
   API and auth    Login screens   Test cases
```

The main agent coordinates the overall objective.

The specialized agents work on their assigned responsibilities.