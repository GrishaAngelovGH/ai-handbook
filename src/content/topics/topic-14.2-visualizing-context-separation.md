### 14.2 Visualizing context separation

```text
                 MAIN AGENT
              Main context window
                      |
        +-------------+-------------+
        |             |             |
        v             v             v
   BACKEND AGENT  FRONTEND AGENT  SECURITY AGENT
        |             |             |
        v             v             v
   Own context    Own context    Own context
        |             |             |
        v             v             v
   Investigation  UI work       Security review
        |             |             |
        +-------------+-------------+
                      |
                      v
              RESULTS / SUMMARIES
                      |
                      v
                 MAIN AGENT
```

The main agent coordinates the work and receives the information it needs.