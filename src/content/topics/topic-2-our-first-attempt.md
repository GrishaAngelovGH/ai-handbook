## 2. Our First Attempt: Just Give the Agent a Task

Let's begin with something simple.

We ask the agent:

"Build a task management application with users, projects, and tasks."

The agent starts working.

It creates a frontend, chooses a database approach, creates API endpoints, and implements authentication.

Eventually, we inspect the result.

We discover several problems:

- The frontend uses one styling convention while other components use another.
- The database relationships are not quite what we expected.
- Some API endpoints don't follow consistent naming.
- The agent created functionality we never requested.
- The application has no clear testing strategy.

The application might even work, but it is becoming difficult to maintain.

What happened?

The agent was given a goal, but not enough information to make consistent decisions.

A human developer joining an existing team would normally receive some form of onboarding:

- An explanation of the product.
- An introduction to the architecture.
- Coding conventions.
- Development instructions.
- Access to relevant systems.
- An understanding of what the team considers finished.

An AI agent needs something similar.

This brings us to the concept of **context**.