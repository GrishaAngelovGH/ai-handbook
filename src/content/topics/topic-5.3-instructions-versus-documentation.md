### 5.3 Instructions versus documentation

This is another distinction worth understanding.

AGENTS.md should primarily tell the agent how to work.

Documentation should explain the system.

For example:

**Instruction:**

"All database queries must go through the repository layer."

**Documentation:**

"The repository layer isolates database access from business logic. It allows services to work independently of the underlying database implementation."

The instruction tells the agent what to do.

The documentation explains why the system works that way.

Both are useful, but they serve different purposes.