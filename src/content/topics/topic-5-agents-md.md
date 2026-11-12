## 5. AGENTS.md: Giving the Agent Its Project Instructions

Now we understand context.

Let's return to our imaginary development team.

We have hired a new developer, and every morning we need to explain the same rules:

- Use TypeScript.
- Follow our naming conventions.
- Keep business logic out of controllers.
- Write tests for new functionality.
- Don't modify generated files.
- Run the test suite before declaring a task complete.

This is repetitive.

A better approach is to write these rules down.

That is the idea behind an agent instruction file.

One convention used by some agentic development environments is a file called:

`AGENTS.md`

It is a Markdown document containing instructions for AI agents working in a project.

The filename and instruction-loading behavior depend on the development environment. Not every agent automatically recognizes this exact filename.

The underlying concept, however, is universal.

**We need a persistent place where project-specific working instructions can live.**