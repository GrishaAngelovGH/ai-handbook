### 7.6 Why this distinction matters

The agent can help us formulate requirements, but it should not silently invent important product decisions.

For example, it might decide that deleting a project should permanently delete all associated tasks.

That could be a reasonable technical implementation, but perhaps our actual product requires archived projects.

The agent cannot reliably determine that business decision without sufficient guidance.

A technically correct implementation can still be the wrong product.

**The developer owns the intended outcome. The agent can help translate that intent into structured requirements and implementation steps.**