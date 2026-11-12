### 3.4 Why context matters in practical development?

Let's return to our application.

We tell the agent:

"Implement task creation."

Without additional context, it might create a simple database operation.

But our actual requirements are:

- Every task belongs to a project.
- Every project belongs to a user.
- Users can only create tasks in their own projects.
- Task creation must validate the title.
- The API must return consistent error responses.

Now the implementation becomes much more meaningful.

The agent can make decisions based on the actual application rather than guessing.

**The quality of an agent's decisions depends heavily on the quality and relevance of its context.**

And this leads us to a discipline that has become increasingly important.