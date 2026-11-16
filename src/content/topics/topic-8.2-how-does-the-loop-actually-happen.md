### 8.2 How does the loop actually happen?

A beginner might imagine that they need to manually prompt the agent after every step.

That is generally not how modern agentic development environments work.

The agent runtime usually manages the technical execution loop.

Every action the agent takes in this loop, such as reading a file, editing code, or running tests, is done through a **tool**. We will look at tools properly in the next part. For now, think of a tool as something the agent can ask the runtime to do on its behalf.

Let's look at an actual example.

We ask:

"Implement task creation, run the relevant tests, investigate failures, fix them, and repeat until the acceptance criteria are satisfied."

The process might look like this:

```text
USER
 |
 | "Implement task creation"
 v
AI MODEL
 |
 | Decides to inspect the existing architecture
 v
TOOL REQUEST
 |
 | Read project files
 v
AGENT RUNTIME
 |
 | Executes file-reading operation
 v
TOOL RESULT
 |
 | Returns source code and project structure
 v
AI MODEL
 |
 | Decides to inspect the task repository
 v
TOOL REQUEST
 |
 | Read repository implementation
 v
AGENT RUNTIME
 |
 | Executes the operation
 v
TOOL RESULT
 |
 | Returns repository code
 v
AI MODEL
 |
 | Decides to modify the service
 v
TOOL REQUEST
 |
 | Edit files
 v
AGENT RUNTIME
 |
 | Applies modifications
 v
TOOL RESULT
 |
 | Reports successful changes
 v
AI MODEL
 |
 | Decides to run tests
 v
TOOL REQUEST
 |
 | Execute test command
 v
AGENT RUNTIME
 |
 | Runs tests
 v
TOOL RESULT
 |
 | Two tests failed
 v
AI MODEL
 |
 | Investigates the failures
 v
TOOL REQUEST
 |
 | Reads errors and modifies implementation
 v
AGENT RUNTIME
 |
 | Executes changes and reruns tests
 v
TOOL RESULT
 |
 | All tests passed
 v
AI MODEL
 |
 | Reports completion
 v
USER
```

Notice what happened.

The user didn't have to send a new message after every tool operation.

The model requested actions, the runtime executed them, and the results were returned to the model.

The model then decided what to do next.

This is the practical agent loop.