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