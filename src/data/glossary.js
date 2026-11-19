export const GLOSSARY_CATEGORIES = [
  { id: 'core', label: 'Core AI Agents', color: 'border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20', selected: 'bg-purple-600 dark:bg-purple-500 text-white shadow-sm' },
  { id: 'context', label: 'Context & Memory', color: 'border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20', selected: 'bg-blue-600 dark:bg-blue-500 text-white shadow-sm' },
  { id: 'documentation', label: 'Files & Documentation', color: 'border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20', selected: 'bg-indigo-600 dark:bg-indigo-500 text-white shadow-sm' },
  { id: 'process', label: 'Development Process', color: 'border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20', selected: 'bg-rose-600 dark:bg-rose-500 text-white shadow-sm' },
  { id: 'tools', label: 'Tools & Integrations', color: 'border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20', selected: 'bg-emerald-600 dark:bg-emerald-500 text-white shadow-sm' },
  { id: 'skills', label: 'Skills & Hooks', color: 'border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20', selected: 'bg-orange-600 dark:bg-orange-500 text-white shadow-sm' },
  { id: 'retrieval', label: 'Retrieval & RAG', color: 'border-cyan-200 dark:border-cyan-800 text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/20', selected: 'bg-cyan-700 dark:bg-cyan-600 text-white shadow-sm' },
  { id: 'subagents', label: 'Subagents', color: 'border-violet-200 dark:border-violet-800 text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20', selected: 'bg-violet-600 dark:bg-violet-500 text-white shadow-sm' },
  { id: 'evaluation', label: 'Evaluation & Verification', color: 'border-fuchsia-200 dark:border-fuchsia-800 text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-50 dark:bg-fuchsia-900/20', selected: 'bg-fuchsia-600 dark:bg-fuchsia-500 text-white shadow-sm' },
]

export const GLOSSARY_TERMS = [
  // --- Core AI Agents ---
  {
    id: 'ai-agent',
    term: 'AI Agent',
    category: 'core',
    definition: 'A system that uses an AI model to interpret goals, make decisions, use available tools, and take actions toward completing a task. Unlike a chatbot, which primarily responds to messages, an agent participates in a multi-step process: receive an objective, understand the situation, decide what to do, select a tool, act, observe the result, and decide what to do next.',
  },
  {
    id: 'ai-model',
    term: 'AI Model',
    category: 'core',
    definition: 'The underlying intelligence that processes information and generates responses or decisions. The model itself does not independently open terminals, modify files, or execute database queries; the surrounding agent environment makes those actions possible. In everyday use it is often called an LLM (large language model).',
  },
  {
    id: 'agent-runtime',
    term: 'Agent Runtime',
    category: 'core',
    definition: 'The software environment that operates the agent. It typically handles sending context to the model, receiving responses, executing requested tools, returning tool results, managing the interaction loop, enforcing permissions and limits, and coordinating delegated tasks.',
  },
  {
    id: 'plan-mode',
    term: 'Plan Mode',
    category: 'core',
    definition: 'A dedicated capability in some agent development environments where the agent focuses on understanding the task, investigating the project, identifying dependencies, and proposing an implementation plan before making any changes. The developer reviews and approves the plan before implementation begins.',
  },
  {
    id: 'chatbot-vs-agent',
    term: 'Chatbot vs. Agent',
    category: 'core',
    definition: 'A key distinction in the handbook: a chatbot primarily responds to messages and produces isolated answers, while an agent participates in an ongoing process, using tools and making decisions across multiple steps toward a goal.',
  },
  {
    id: 'hallucination',
    term: 'Hallucination',
    category: 'core',
    definition: 'When an AI model states something incorrect while sounding confident or certain. An agent may invent a function, library, or API that does not exist, claim work is finished when it is only partly done, or misread an instruction and carry on confidently. This is why agent output must always be verified.',
  },
  {
    id: 'agent-autonomy',
    term: 'Agent Autonomy',
    category: 'core',
    definition: 'The degree of independence an agent has to act on its own. An agent should have enough autonomy to be useful, but not unlimited authority — important decisions (product direction, security, privacy, production deploys) remain with the human via human-in-the-loop approvals.',
  },
  {
    id: 'llm',
    term: 'LLM (Large Language Model)',
    category: 'core',
    definition: 'The kind of AI model behind most AI agents, trained on large amounts of text and code to understand and generate language and code. "LLM" is the everyday name for what this guide calls the AI model.',
  },
  {
    id: 'agentic',
    term: 'Agentic',
    category: 'core',
    definition: 'Describes software or a way of working in which an AI model takes multi-step actions toward a goal, using tools and feedback, instead of only answering a single message. "Agentic development" means building software together with such an agent.',
  },
  {
    id: 'vibe-coding',
    term: 'Vibe Coding',
    category: 'core',
    definition: 'An informal style of building software where you describe what you want, accept what the AI generates, and do little reviewing or verifying. It is often contrasted with the agentic development described in this guide, where specifications, plans, verification, and review keep the developer in control.',
  },
  {
    id: 'reasoning-mode',
    term: 'Reasoning Mode (Thinking Mode)',
    category: 'core',
    definition: 'A model setting where the model works through a problem step by step before giving its answer, which usually helps on complex or multi-step tasks but takes more time and tokens. It is different from plan mode: reasoning mode changes how the model thinks, while plan mode limits what the agent is allowed to do until you approve its plan. For example, you might turn on extended thinking for a hard debugging task and leave it off for a simple rename.',
  },

  // --- Context & Memory ---
  {
    id: 'context',
    term: 'Context',
    category: 'context',
    definition: 'The information available to the model when it generates its next response or decides what action to take. Context can include the current conversation, the task objective, project documentation, source code, configuration files, previous tool results, error messages, architectural decisions, and working instructions.',
  },
  {
    id: 'context-window',
    term: 'Context Window',
    category: 'context',
    definition: 'The limited amount of information a model can consider in a single interaction, measured in tokens. Everything the model sees counts toward the limit, including messages, project instructions, files read, tool results, and tool definitions.',
  },
  {
    id: 'tokens',
    term: 'Tokens',
    category: 'context',
    definition: 'Small pieces of text (roughly a short word or part of a word) used to measure context window capacity. The number of tokens determines how much information fits in the model\'s working context at once.',
  },
  {
    id: 'memory',
    term: 'Memory',
    category: 'context',
    definition: 'Information retained for possible use later, as distinct from context (information currently available). Memory can be stored in files, databases, summaries, or other mechanisms, and the agent may retrieve relevant memories into its current context.',
  },
  {
    id: 'context-compaction',
    term: 'Context Compaction',
    category: 'context',
    definition: 'A process where earlier conversation and interaction history is summarized or reduced while preserving information considered important for continuing the task. Compaction helps the agent continue working when the context window becomes crowded, though some details may be lost.',
  },
  {
    id: 'fresh-session',
    term: 'Fresh Session',
    category: 'context',
    definition: 'Starting a new, clean agent session for each task rather than continuing one long conversation. Long sessions degrade as old debugging history fills the context window; a fresh session lets project files (SPEC.md, AGENTS.md, PLAN.md, SESSION-LOG.md) carry the memory instead.',
  },
  {
    id: 'context-engineering',
    term: 'Context Engineering',
    category: 'context',
    definition: 'The practice of designing, organizing, and supplying the information an AI model needs to perform a task effectively. It decides what information the agent receives, where it lives, when it is loaded, how it is organized, and what takes priority — following the principle of relevant context, not maximum context.',
  },
  {
    id: 'prompt-engineering',
    term: 'Prompt Engineering',
    category: 'context',
    definition: 'The practice of formulating instructions or questions to an AI model (e.g., "Create a clean, responsive dashboard"). Context engineering goes further by asking whether the agent knows the project knowledge the prompt assumes.',
  },
  {
    id: 'context-management',
    term: 'Context Management',
    category: 'context',
    definition: 'Keeping relevant information available and current throughout the agent\'s work. Together with prompt engineering ("how do I ask?") and context engineering ("what does the agent need to know?"), it forms the complete picture of working with agent context.',
  },
  {
    id: 'prompt',
    term: 'Prompt',
    category: 'context',
    definition: 'The text you send to a model or agent: a request, question, or instruction. In an agent, the model receives much more than the prompt, such as instructions, files, and tool results, which is why the prompt is only one part of the context.',
  },
  {
    id: 'system-prompt',
    term: 'System Prompt',
    category: 'context',
    definition: 'Standing instructions that an AI tool gives the model at the start of every conversation, defining its role, behavior, and rules. It is written by the tool\'s makers. Your project instruction file (AGENTS.md or CLAUDE.md) is added to the context in addition to it.',
  },

  // --- Files & Documentation ---
  {
    id: 'spec-md',
    term: 'SPEC.md',
    category: 'documentation',
    definition: 'The source of truth for what is being built and why. SPEC.md records goals, non-goals, user flows, screens, data entities, and open questions, so later prompts can point at it instead of re-explaining. It is about what, not how (technical conventions belong in AGENTS.md).',
  },
  {
    id: 'agents-md',
    term: 'AGENTS.md / CLAUDE.md',
    category: 'documentation',
    definition: 'Standing instructions the agent reads at the start of every session. AGENTS.md is the short operating manual covering stack, commands, conventions, commit format, and workflow rules. Claude Code uses CLAUDE.md instead. The filename depends on the environment; the underlying concept (a persistent place for project instructions) is universal. It is also called the instruction file.',
  },
  {
    id: 'plan-md',
    term: 'PLAN.md',
    category: 'documentation',
    definition: 'Breaks the spec into phases of small tasks, each with acceptance criteria, so every agent session has a clear, checkable target. Phase 1 should be a thin vertical slice; each task fits one session and has a "done when" line.',
  },
  {
    id: 'session-log-md',
    term: 'SESSION-LOG.md',
    category: 'documentation',
    definition: 'A handoff note so a fresh agent session can pick up where the last one stopped. Each entry records what was done, decisions made, what is next, and known issues. Appended after every task.',
  },
  {
    id: 'product-overview',
    term: 'Product Overview',
    category: 'documentation',
    definition: 'Documentation explaining what the application is, who uses it, and what problem it solves. Typically captured in docs/product-overview.md.',
  },
  {
    id: 'requirements',
    term: 'Requirements',
    category: 'documentation',
    definition: 'Documentation explaining what the application should do. Captured in docs/requirements.md or split into per-feature documents as the project grows.',
  },
  {
    id: 'architecture',
    term: 'Architecture',
    category: 'documentation',
    definition: 'Documentation explaining how the application is structured and how its parts communicate (frontend, backend, database, authentication, API boundaries, testing strategy). Captured in docs/architecture.md.',
  },
  {
    id: 'database-design',
    term: 'Database Design',
    category: 'documentation',
    definition: 'Documentation explaining entities, relationships, constraints, and data ownership. Captured in docs/database-design.md.',
  },
  {
    id: 'api-design',
    term: 'API Design',
    category: 'documentation',
    definition: 'Documentation explaining available endpoints and expected request and response structures. Captured in docs/api-design.md.',
  },
  {
    id: 'adr',
    term: 'Architecture Decision Record (ADR)',
    category: 'documentation',
    definition: 'A record of an important architectural decision, its context, the alternatives considered, and the reason for choosing a particular approach. Stored in docs/decisions/ so agents joining later understand not only what was built, but why.',
  },
  {
    id: 'decisions-log',
    term: 'Decisions Log',
    category: 'documentation',
    definition: 'A place where important choices and rejections are recorded. New entries are added and old ones are never rewritten, preserving project history for the agent and future sessions.',
  },
  {
    id: 'product-intent',
    term: 'Product Intent',
    category: 'documentation',
    definition: 'What we are trying to build — coming from the product owner, developer, or customer. The developer owns the intended product behavior, while the agent can help formalize it into structured requirements.',
  },
  {
    id: 'specification',
    term: 'Specification',
    category: 'documentation',
    definition: 'A structured description of requirements, expected behavior, constraints, and acceptance criteria. The agent can help create it by asking clarifying questions and suggesting edge cases, but the developer reviews and confirms it.',
  },
  {
    id: 'non-goals',
    term: 'Non-goals',
    category: 'documentation',
    definition: 'What you are explicitly not building. A SPEC.md section that earns its keep because agents tend to over-build; listing non-goals prevents the agent from silently adding features you never requested (for example, multiple users, barcodes, or payments).',
  },
  {
    id: 'implementation-plan',
    term: 'Implementation Plan',
    category: 'documentation',
    definition: 'A description of how the specification will be implemented, usually created after requirements are clear. The agent can propose it and the developer can review it before changes are made.',
  },

  // --- Development Process ---
  {
    id: 'development-loop',
    term: 'Development Loop',
    category: 'process',
    definition: 'The core cycle of agentic development: Understand → Plan → Act → Observe → Evaluate → (Is it correct? No: Improve → Act again / Yes: Complete). Nothing is committed until reviewed.',
  },
  {
    id: 'loop-engineering',
    term: 'Loop Engineering',
    category: 'process',
    definition: 'Deliberately designing the repeated cycle through which an agent acts, observes results, evaluates them, and improves its work. A loop is only as good as its feedback (compiler errors, tests, lint, API responses, logs, code review).',
  },
  {
    id: 'task-decomposition',
    term: 'Task Decomposition',
    category: 'process',
    definition: 'The process of dividing a large task into smaller, understandable tasks because smaller tasks are easier to understand, implement, test, review, correct, and track.',
  },
  {
    id: 'vertical-slice',
    term: 'Vertical Slice',
    category: 'process',
    definition: 'One flow working end to end (UI, API, database), used as Phase 1 of a plan. Vertical slices expose integration problems early rather than building all the backend first and all the frontend later.',
  },
  {
    id: 'acceptance-criteria',
    term: 'Acceptance Criteria',
    category: 'process',
    definition: 'Conditions that must be satisfied for a task to be considered complete (e.g., "Only the project owner can delete a project"). They give the agent something concrete to verify and come from the developer, not the implementation.',
  },
  {
    id: 'definition-of-done',
    term: 'Definition of Done (DoD)',
    category: 'process',
    definition: 'Broader conditions that must be satisfied before work is considered complete (implementation complete, acceptance criteria satisfied, tests pass, no critical regressions, documentation updated, changes reviewed). Distinct from acceptance criteria, which describe whether a particular feature behaves correctly.',
  },
  {
    id: 'human-in-the-loop',
    term: 'Human-in-the-Loop',
    category: 'process',
    definition: 'Designing the workflow so a human participates in important decisions or actions (e.g., adding dependencies, changing database schema, deleting production data, deploying to production). Routine low-risk actions run automatically; human attention is saved for decisions that matter.',
  },
  {
    id: 'brief',
    term: 'Brief',
    category: 'process',
    definition: 'A rough initial product description containing who the user is, the core actions, the stack preference, and constraints (hosting, auth, budget, deadline). It is the starting point before the agent interview and SPEC.md.',
  },
  {
    id: 'spec-driven-development',
    term: 'Spec-Driven Development',
    category: 'process',
    definition: 'A way of working in which a written specification is created and reviewed before any code, and then guides planning and implementation, commonly as specify, plan, tasks, and implement. The specification, plan, and development loop in this guide follow the same idea in a lightweight form.',
  },
  {
    id: 'agent-interview',
    term: 'Agent Interview',
    category: 'process',
    definition: 'A step where the agent asks the developer questions, one at a time, until it has enough information to write a specification. It surfaces decisions the developer had not considered, such as authentication, the data model, error states, and what happens on empty screens.',
  },

  // --- Tools & Integrations ---
  {
    id: 'tool',
    term: 'Tool',
    category: 'tools',
    definition: 'An available capability that allows an agent to interact with something outside its immediate language-generation process. Examples: reading/writing files, searching a codebase, running terminal commands, executing tests, querying a database, calling an API, opening a browser.',
  },
  {
    id: 'tool-permissions',
    term: 'Tool Permissions',
    category: 'tools',
    definition: 'Access restrictions determining which actions an agent may perform. Reading source files is generally low risk; editing files, running commands, deleting records, and deploying to production carry higher risk and may require approval.',
  },
  {
    id: 'prompt-injection',
    term: 'Prompt Injection',
    category: 'tools',
    definition: 'When content read by the agent (a web page, issue description, third-party file) contains hidden instructions attempting to override the agent\'s rules. Protections include keeping secrets out of agent-readable files, avoiding auto-approve settings, treating outside content as information not instructions, and running the agent in a safe environment.',
  },
  {
    id: 'mcp',
    term: 'MCP (Model Context Protocol)',
    category: 'tools',
    definition: 'An open protocol that standardizes how AI applications connect to external tools and data sources. Often compared to USB: before standardized connectors, devices needed different connection methods; MCP provides a common interface between AI applications and external capabilities.',
  },
  {
    id: 'mcp-host',
    term: 'MCP Host',
    category: 'tools',
    definition: 'The AI application that provides the environment in which the model operates (for example, an AI coding environment).',
  },
  {
    id: 'mcp-client',
    term: 'MCP Client',
    category: 'tools',
    definition: 'The component within the MCP host that communicates with an MCP server.',
  },
  {
    id: 'mcp-server',
    term: 'MCP Server',
    category: 'tools',
    definition: 'A program that exposes tools, resources, or prompts through the MCP protocol. An MCP server might provide access to GitHub, a database, an issue tracker, documentation, or internal business systems.',
  },
  {
    id: 'mcp-tools',
    term: 'MCP Tools',
    category: 'tools',
    definition: 'One of the three MCP capabilities: actions the model can invoke (e.g., "Create an issue").',
  },
  {
    id: 'mcp-resources',
    term: 'MCP Resources',
    category: 'tools',
    definition: 'One of the three MCP capabilities: data and contextual information that can be exposed to the AI application (e.g., "Read project documentation").',
  },
  {
    id: 'mcp-prompts',
    term: 'MCP Prompts',
    category: 'tools',
    definition: 'One of the three MCP capabilities: reusable prompt templates exposed by a server (e.g., "Generate a bug report").',
  },
  {
    id: 'api',
    term: 'API',
    category: 'tools',
    definition: 'An interface that exposes functionality of an application or service. An MCP server may itself communicate with an ordinary REST API, a database, or another service; the agent interacts through the capabilities exposed by the MCP server rather than the internal API directly.',
  },
  {
    id: 'tool-calling',
    term: 'Tool Calling (Function Calling)',
    category: 'tools',
    definition: 'The mechanism by which the model requests an action, such as reading a file or running tests, in a structured form. The agent runtime carries out the request and returns the result to the model. The model never executes anything itself.',
  },
  {
    id: 'sandbox',
    term: 'Sandbox',
    category: 'tools',
    definition: 'An isolated environment in which the agent runs, so that a mistake cannot damage anything important. For example, a container, a virtual machine, or a restricted workspace with limited files and network access.',
  },
  {
    id: 'auto-approve',
    term: 'Auto-Approve',
    category: 'tools',
    definition: 'A setting where the agent\'s actions run without asking the human to approve each one. It saves time on routine work but removes a safeguard, so it is best limited to low-risk actions or to a sandbox.',
  },
  {
    id: 'least-privilege',
    term: 'Least Privilege',
    category: 'tools',
    definition: 'Giving an agent only the access its task requires and nothing more, for example read-only access for investigation and no production credentials for development work.',
  },

  // --- Skills & Hooks ---
  {
    id: 'agent-skills',
    term: 'Agent Skills',
    category: 'skills',
    definition: 'Reusable packages of instructions, knowledge, and sometimes supporting resources that help an agent perform a particular type of task (e.g., create an API endpoint, investigate a bug, write migrations, review a pull request). Only their short descriptions fill the agent\'s context until one is needed.',
  },
  {
    id: 'skill-md',
    term: 'SKILL.md',
    category: 'skills',
    definition: 'The file format used to define an agent skill, typically containing a name, description, procedure, and important rules (e.g., skills/create-api-endpoint/SKILL.md).',
  },
  {
    id: 'hooks',
    term: 'Hooks',
    category: 'skills',
    definition: 'Actions that execute automatically at specific points in the agent workflow (before a command runs, after a file is modified, before a task completes). Unlike skills, which are requests the agent may forget, hooks run automatically when the event occurs, making them safer for must-always-happen actions like formatting or blocking protected file edits.',
  },
  {
    id: 'progressive-disclosure',
    term: 'Progressive Disclosure',
    category: 'skills',
    definition: 'Loading information in layers: only a short description is visible at first, and the full instructions are loaded when they are needed. Agent skills work this way, so many skills can exist without filling the context window.',
  },

  // --- Retrieval & RAG ---
  {
    id: 'rag',
    term: 'RAG (Retrieval-Augmented Generation)',
    category: 'retrieval',
    definition: 'An approach where relevant external information is retrieved and supplied to an AI model when generating an answer, instead of expecting the model to already know everything. Useful when knowledge is large, distributed, or hard to search efficiently; not mandatory for every application.',
  },
  {
    id: 'chunking',
    term: 'Chunking',
    category: 'retrieval',
    definition: 'Splitting documents into smaller sections (chunks) as part of a RAG pipeline, before converting them into vector embeddings and storing them in a searchable index.',
  },
  {
    id: 'embedding',
    term: 'Embedding',
    category: 'retrieval',
    definition: 'A numerical representation of information that helps systems compare semantic similarity. Enables retrieval based on meaning rather than just exact keyword matches.',
  },
  {
    id: 'vector-database',
    term: 'Vector Database',
    category: 'retrieval',
    definition: 'A searchable index that stores vector embeddings. In a RAG pipeline, document chunks are converted to embeddings and stored here; at query time the user query is embedded and relevant sections are retrieved.',
  },
  {
    id: 'semantic-search',
    term: 'Semantic Search',
    category: 'retrieval',
    definition: 'Retrieval based on meaning (using embeddings) rather than exact keyword matches. A dedicated RAG implementation usually involves semantic search; an ordinary text-search tool is retrieval in a broad sense but not necessarily RAG.',
  },

  // --- Subagents ---
  {
    id: 'subagents',
    term: 'Subagents',
    category: 'subagents',
    definition: 'Agents assigned more specific tasks by another (main) agent. For example, a main agent implementing authentication might delegate to backend, frontend, and security agents working on their assigned responsibilities.',
  },
  {
    id: 'separate-context',
    term: 'Separate Context',
    category: 'subagents',
    definition: 'Subagents can work in their own context windows, isolating specialized investigations from the main agent. The subagent returns a concise summary (relevant files, patterns, recommended changes, constraints, problems) so the main agent\'s context stays focused on the overall objective.',
  },

  // --- Evaluation & Verification ---
  {
    id: 'evals',
    term: 'Evals (Evaluations)',
    category: 'evaluation',
    definition: 'Measurements of how well an AI system performs against defined expectations. For an agent: does it follow instructions, choose appropriate tools, modify correct files, satisfy acceptance criteria, avoid unnecessary changes, recover from errors? Software tests evaluate the application; agent evaluations evaluate the AI system\'s behavior.',
  },
  {
    id: 'automated-tests',
    term: 'Automated Tests',
    category: 'evaluation',
    definition: 'Executable checks that help establish whether the implementation behaves as expected. Common categories: unit tests, integration tests, and end-to-end tests. Tests are only as meaningful as the test itself, which is why acceptance criteria come from the developer.',
  },
  {
    id: 'unit-tests',
    term: 'Unit Tests',
    category: 'evaluation',
    definition: 'Tests that check small pieces of functionality independently.',
  },
  {
    id: 'integration-tests',
    term: 'Integration Tests',
    category: 'evaluation',
    definition: 'Tests that check whether different parts of the application work together.',
  },
  {
    id: 'e2e-tests',
    term: 'End-to-End Tests',
    category: 'evaluation',
    definition: 'Tests that check complete user workflows through the application (e.g., log in → create a project → create a task → mark complete → refresh → task remains completed).',
  },
  {
    id: 'observability',
    term: 'Observability',
    category: 'evaluation',
    definition: 'Having enough information about a system\'s internal behavior to understand what is happening. For agentic systems: which tools were called, what actions performed, which files changed, which errors occurred, how many iterations required, whether human approval was requested, whether the result passed verification.',
  },
  {
    id: 'code-review',
    term: 'Code Review',
    category: 'evaluation',
    definition: 'Reviewing the agent\'s diff before committing. Emphasized in the workflow as the real bottleneck that should not be skipped — a change that looks plausible is not necessarily correct, and the developer remains responsible for what gets merged. Every diff should be read and the app run manually before committing.',
  },
]

export function getCategoryColor(categoryId) {
  const category = GLOSSARY_CATEGORIES.find((c) => c.id === categoryId)
  return category ? category.color : GLOSSARY_CATEGORIES[0].color
}

export function getCategoryLabel(categoryId) {
  const category = GLOSSARY_CATEGORIES.find((c) => c.id === categoryId)
  return category ? category.label : 'Other'
}
