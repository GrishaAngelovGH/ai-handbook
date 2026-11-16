### 1.2 An agent is not magic

It is tempting to imagine that an agent understands everything about your application.

It doesn't.

An AI model does not automatically know:

- What your application is supposed to do.
- Which architectural decisions you have made.
- Which conventions your project follows.
- What has already been implemented.
- Which external services are available.
- What should happen when something goes wrong.

It can also be wrong while sounding certain.

An agent may:

- Invent a function, library, or API that doesn't exist.
- Claim that work is finished when it is only partly done.
- Give a different answer to the same request on a different run.
- Misread an instruction and carry on confidently.

None of this makes agents unusable. It means their output has to be verified, which is the theme of the rest of this guide.

It works with the information made available to it.

This introduces our first important realization:

**An agent is only as effective as the instructions, context, tools, and feedback available to it.**

We will spend the rest of this guide understanding how to provide those things.