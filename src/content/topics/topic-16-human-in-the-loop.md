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

Approval only works if the human actually looks.

If the agent asks for permission for every small action, people quickly begin approving without reading. So it is better to let routine, low-risk actions run automatically and save human attention for the decisions that matter.

The same applies to reviewing the agent's code. A change that looks plausible isn't necessarily correct, and the developer remains responsible for what gets merged.

The important principle is:

**An agent should have enough autonomy to be useful, but not unlimited authority.**