### 4.3 The practical principle: relevant context, not maximum context

Imagine implementing authentication.

The agent probably needs:

- Authentication requirements.
- Existing user model.
- Database structure.
- API conventions.
- Security requirements.
- Relevant frontend components.

It probably doesn't need the complete documentation for an unrelated reporting module.

Context engineering is therefore also about selection.

We want the agent to see enough to make good decisions without overwhelming it with unrelated information.