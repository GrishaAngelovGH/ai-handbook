### 13.1 What is RAG?

RAG is an approach where relevant external information is retrieved and supplied to an AI model when generating an answer.

Instead of expecting the model to already know everything, we give it access to a knowledge source.

For example:

The agent receives:

"How does our application handle project ownership?"

A retrieval system searches the documentation and finds:

- The project database model.
- The authorization rules.
- An architectural decision record.
- The relevant service implementation.

Those results are supplied to the model as context.

The agent can then produce an answer based on the retrieved information.