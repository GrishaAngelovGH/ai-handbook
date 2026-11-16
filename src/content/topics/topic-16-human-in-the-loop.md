## 16. Human-in-the-Loop: The Human Is Still Responsible

At this point, you might wonder:

"If the agent can plan, write code, execute commands, test, and fix problems, why do we still need a developer?"

Because not every decision should be delegated.

Some decisions involve:

- Product direction.
- Business requirements.
- Security.
- Privacy.
- Architecture.
- Financial consequences.
- Production infrastructure.

This leads to the concept of **human-in-the-loop**.

It means designing the workflow so that a human participates in important decisions or actions.

For example:

| Action | Possible approval approach |
| --- | --- |
| Read project files | Automatic |
| Run unit tests | Automatic |
| Edit source code | Permitted within scope |
| Add a new dependency | Human review |
| Change database schema | Review required |
| Delete production data | Explicit approval |
| Deploy to production | Human authorization |

The exact permission model depends on the system and its risk.

The important principle is:

**An agent should have enough autonomy to be useful, but not unlimited authority.**