### 8.6 Engineering better loops

A development loop is only as good as its feedback.

For our application, useful feedback includes:

- Compiler errors.
- Type checking.
- Unit tests.
- Integration tests.
- End-to-end tests.
- Database migration results.
- API responses.
- Browser behavior.
- Logs.
- Security checks.
- Code review.

A loop without meaningful verification can become a cycle of repeatedly changing code without knowing whether the application is getting better.

A loop can also go wrong.

An agent that keeps failing may try the same fix again and again, using up time and effort without making progress. And when a test fails, the easiest way to make it pass isn't always to fix the code. The agent might change the test or special-case the code to satisfy it.

That is why a good loop has limits and oversight:

- Decide when the agent should stop and ask for help instead of retrying forever.
- Review changes to tests as carefully as changes to code.
- Check that a passing test really proves the behavior we care about.

**The goal is not to make the agent repeat actions. The goal is to make every iteration produce useful information.**