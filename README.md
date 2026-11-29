# AI Handbook

A practical, story-driven guide to understanding AI agents, context engineering, agent
instructions, MCP, development loops, subagents, and the modern AI-assisted software
development process. The handbook is an interactive React app: read the story, take quizzes
to unlock the next topic, look up vocabulary, and watch your own text turn into tokens.

Implemented features:

* Home page with cards linking to every section
* Story Mode
  - Progress overview showing completed topics and a progress bar
  - Begin / Continue button that jumps to the first incomplete topic
  - Grid of all topics with completed / not completed badges
  - Clear all progress with a confirmation prompt
* Topic reader
  - Markdown rendering with GitHub-flavored markdown (tables, lists, links, code)
  - Previous / Next navigation between topics
  - Topics locked until the previous quiz is passed
  - Topic finder modal with keyboard navigation
  - Per-topic quiz with shuffled options, pass mark, explanations and retry
  - Confetti celebration on passing a quiz
  - Quiz progress and best scores persisted in local storage
  - Listen mode that reads a topic aloud with the browser speech engine
    - Play, pause, resume and stop controls
    - Reading speed control
    - Voice selection with a "100% local" indicator for on-device voices
  - Deep links to a topic via `?topic=` query parameter
  - Back to top button and Home button
* Glossary
  - Search across terms, definitions and categories with match highlighting
  - Category filters with per-category counts
  - Glossary quiz modal with randomized terms and distractors, scoring and replay
* Token Visualizer
  - Text input with live character count, clear action and preset examples
  - Vocabulary selector covering six tokenizers
  - Step-by-step breakdown: text to bytes, pre-tokenization, merge trace, token ids and summary
  - Comparison table of all six vocabularies with token counts, click any row to switch
  - Back to home and back to top controls
* Agentic Workflow
  - Markdown walkthrough of the real AI-assisted development workflow
* Tokenization API server
  - `GET /api/health` health check
  - `GET /api/encodings` list of supported vocabularies
  - `POST /api/tokenize` token analysis with a 10,000 character limit
* Light and dark theme with a global toggle (persisted, follows the system by default)
* Responsive layout and scroll restoration between pages
* Keyboard shortcuts
  - Press `Ctrl`+`F` to open the topic finder


## The project is using the following technologies:

<img src="https://img.shields.io/badge/React.JS-%23563D7C.svg?style=flat&logo=react&color=white&logoColor=61DAFB" height="30"> <img src="https://img.shields.io/badge/react--router--dom-%23563D7C.svg?style=flat&logo=react-router&color=white&logoColor=F44250" height="30"> <img src="https://img.shields.io/badge/Tailwind_CSS-%23563D7C.svg?style=flat&logo=tailwindcss&color=white&logoColor=38bdf8" height="30"> <img src="https://img.shields.io/badge/TanStack_Query-%23563D7C.svg?style=flat&logo=tanstack&color=white&logoColor=FF4154" height="30"> <img src="https://img.shields.io/badge/react--markdown-%23563D7C.svg?style=flat&logo=markdown&color=white&logoColor=000000" height="30"> <img src="https://img.shields.io/badge/remark--gfm-%23563D7C.svg?style=flat&logo=remark&color=white&logoColor=000000" height="30"> <img src="https://img.shields.io/badge/canvas--confetti-%23563D7C.svg?style=flat&logo=canvas&color=white&logoColor=E4572E" height="30"> <img src="https://img.shields.io/badge/Node.js-%23563D7C.svg?style=flat&logo=nodedotjs&color=white&logoColor=5FA04E" height="30"> <img src="https://img.shields.io/badge/Express-%23563D7C.svg?style=flat&logo=express&color=white&logoColor=000000" height="30"> <img src="https://img.shields.io/badge/tiktoken-%23563D7C.svg?style=flat&color=white" height="30">