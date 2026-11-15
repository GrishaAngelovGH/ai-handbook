### 13.5 Is every search operation RAG?

Not necessarily.

An agent searching files using a text-search tool is using retrieval in a broad sense.

However, a dedicated RAG implementation usually involves retrieving relevant information using semantic search, often with embeddings, and supplying the results to the model.

This distinction matters because we don't want to build a complex RAG system when ordinary code search is already sufficient.