# Part 6 — Making the Agent Reliable

## 15. Verification and Evaluation: How Do We Know the Agent Is Correct?

Our application now has a substantial implementation.

But we need to answer an important question:

How do we know the agent is doing good work?

A successful compilation is not enough.

A feature can compile and still be incorrect.

For example:

The agent implements project deletion.

The endpoint works.

The database removes the project.

But it also accidentally removes data belonging to another user.

Technically, the operation succeeded.

Functionally, it is a serious failure.

We need a way to evaluate the quality of the result.