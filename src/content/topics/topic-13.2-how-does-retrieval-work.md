### 13.2 How does retrieval work?

A typical RAG system has several stages:

1. Collect documents.
2. Split documents into smaller sections, often called chunks.
3. Convert those sections into vector embeddings.
4. Store the embeddings in a searchable index.
5. Convert a user query into an embedding.
6. Retrieve relevant sections.
7. Supply those sections to the AI model.

An embedding is a numerical representation of information that helps systems compare semantic similarity.

This allows retrieval based on meaning, not just exact keyword matches.