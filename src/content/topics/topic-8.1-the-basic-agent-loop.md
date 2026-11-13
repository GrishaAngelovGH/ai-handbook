### 8.1 The basic agent loop

An agentic development loop looks like this:

text

```text
        OBJECTIVE
            |
            v
        UNDERSTAND
            |
            v
          PLAN
            |
            v
          ACT
            |
            v
        OBSERVE
            |
            v
        EVALUATE
            |
            v
       Is it correct?
         /      \
       No        Yes
       |          |
       v          v
    IMPROVE     COMPLETE
       |
       v
    ACT AGAIN
```

Let's understand each stage.

**Understand**

The agent examines the task, relevant files, instructions, and current project state.

**Plan**

It determines which actions are needed.

**Act**

It writes code, edits files, executes commands, or uses available tools.

**Observe**

It examines the results of its actions.

**Evaluate**

It determines whether the result satisfies the requirements.

**Improve**

If something is wrong, it adjusts the implementation and tries again.