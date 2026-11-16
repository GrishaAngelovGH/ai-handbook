### 7.2 What does a practical plan look like?

For our application, a proposed plan might look like this:

```text
Objective: Implement project management.

Step 1: Inspect the existing application.
Step 2: Review database models.
Step 3: Review project requirements.
Step 4: Define database changes.
Step 5: Write tests for the expected behavior.
Step 6: Implement project repository.
Step 7: Implement project service.
Step 8: Implement API endpoints.
Step 9: Add validation and authorization.
Step 10: Implement frontend screens.
Step 11: Run the tests and the application, then verify functionality.
```
Notice that the tests are written before the implementation. They describe what "working" means, so the agent can check its own progress as it builds. Agents need something to check their work against. Without that, they can report "done" without evidence.

The developer can review this plan before the agent makes significant changes.

For a small task, a separate planning phase may be unnecessary.

For a major architectural change, it can prevent substantial rework.