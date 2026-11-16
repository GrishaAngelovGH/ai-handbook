### 15.2 Automated tests

Tests are executable checks that help establish whether the implementation behaves as expected.

Common categories include:

**Unit tests**

Test small pieces of functionality independently.

**Integration tests**

Test whether different parts of the application work together.

**End-to-end tests**

Test complete user workflows through the application.

For example:

```text
User logs in
     |
     v
Creates a project
     |
     v
Creates a task
     |
     v
Marks the task complete
     |
     v
Refreshes the page
     |
     v
Task remains completed
```

A passing test is only as meaningful as the test itself.

If the agent writes both the code and its tests, the tests may simply confirm what the code already does, including its mistakes. That is why the acceptance criteria matter: they come from us, not from the implementation.

When reviewing, ask whether the tests would actually fail if the feature were broken.