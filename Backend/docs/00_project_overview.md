# Arena Backend — Master Documentation Index

> **Engineering Handbook** — Written for someone who will revise, debug, extend, or explain this project in an interview.

---

## What Is This Project?

**AI Arena** is a backend server that does one very specific and powerful thing:

> It takes a question from a user, sends it to **two different AI models** (Mistral AI and Cohere), collects both answers, then sends those answers to a **third AI model** (Gemini) which acts as a **judge** — scoring and reasoning about which answer was better.

Think of it like a **debate show**:
- Two debaters (Mistral and Cohere) answer the same question.
- A third party judge (Gemini) evaluates both and gives scores with reasoning.
- The audience (the frontend / user) sees all the responses + the verdict.

---

## The Complete File Map

```
Arena/Backend/
│
├── .env                        ← Secret API keys (never shared publicly)
├── .gitignore                  ← Tells Git what NOT to track
├── package.json                ← Project manifest: dependencies & scripts
├── tsconfig.json               ← TypeScript compiler settings
├── server.ts                   ← Entry point: starts the HTTP server on port 3000
│
├── docs/                       ← Comprehensive documentation handbook
│   ├── 00_project_overview.md
│   ├── 01_02_gitignore_and_env.md
│   ├── 03_04_package_and_tsconfig.md
│   ├── 05_06_server_and_app.md
│   ├── 07_08_config_and_models.md
│   └── 09_graph_ai.md
│
└── src/
    ├── app.ts                  ← Express app: registers routes & middleware
    │
    ├── config/
    │   └── config.ts           ← Reads API keys from .env and exports them safely
    │
    └── ai/
        ├── model.ai.ts         ← Creates and exports the 3 AI model instances
        └── graph.ai.ts         ← The brain: LangGraph workflow that runs the Arena
```

---

## Architecture At A Glance

```
CLIENT (Browser / Frontend)
        │
        │  POST /api/arena  { question: "..." }
        ▼
┌─────────────────────────────┐
│         server.ts           │  ← Starts the server, listens on port 3000
└─────────────────────────────┘
        │
        ▼
┌─────────────────────────────┐
│          app.ts             │  ← Express app: CORS, JSON parsing, Routes
└─────────────────────────────┘
        │
        ▼
┌─────────────────────────────┐
│       graph.ai.ts           │  ← LangGraph: orchestrates the AI pipeline
│                             │
│  ┌──────────────────────┐   │
│  │    solutionNode      │   │  ← Asks Mistral + Cohere simultaneously
│  └──────────────────────┘   │
│            │                │
│  ┌──────────────────────┐   │
│  │      judgeNode       │   │  ← Asks Gemini to score both solutions
│  └──────────────────────┘   │
└─────────────────────────────┘
        │
        ▼
    model.ai.ts                ← Holds the 3 configured AI model instances
        │
        ▼
    config.ts                  ← Reads API keys from .env
        │
        ▼
     .env file                 ← Contains the actual secret keys
```

---

## Documentation Sections (Read In Order)

| # | File | What It Covers |
|---|------|----------------|
| 01 | [`.gitignore`](file:///d:/Sheryian/full%20Stack%20Projects/Arena/Backend/.gitignore) | Source control hygiene |
| 02 | [`.env`](file:///d:/Sheryian/full%20Stack%20Projects/Arena/Backend/.env) | Secret management |
| 03 | [`package.json`](file:///d:/Sheryian/full%20Stack%20Projects/Arena/Backend/package.json) | Project manifest & dependencies |
| 04 | [`tsconfig.json`](file:///d:/Sheryian/full%20Stack%20Projects/Arena/Backend/tsconfig.json) | TypeScript compiler configuration |
| 05 | [`server.ts`](file:///d:/Sheryian/full%20Stack%20Projects/Arena/Backend/server.ts) | HTTP server entry point |
| 06 | [`src/app.ts`](file:///d:/Sheryian/full%20Stack%20Projects/Arena/Backend/src/app.ts) | Express app, middleware, routes |
| 07 | [`src/config/config.ts`](file:///d:/Sheryian/full%20Stack%20Projects/Arena/Backend/src/config/config.ts) | Configuration & secret loading |
| 08 | [`src/ai/model.ai.ts`](file:///d:/Sheryian/full%20Stack%20Projects/Arena/Backend/src/ai/model.ai.ts) | AI model instances |
| 09 | [`src/ai/graph.ai.ts`](file:///d:/Sheryian/full%20Stack%20Projects/Arena/Backend/src/ai/graph.ai.ts) | LangGraph AI pipeline (the core brain) |

---

## Technology Stack Summary

| Technology | Version | Purpose |
|---|---|---|
| **TypeScript** | ^7.0.2 | Type-safe JavaScript for the backend |
| **Node.js** | Runtime | Runs JavaScript on the server |
| **Express** | ^5.2.1 | HTTP server framework |
| **tsx** | ^4.23.1 | Runs TypeScript files directly without compiling |
| **LangChain** | ^1.5.3 | AI model abstraction layer |
| **LangGraph** | ^1.4.8 | AI workflow orchestration (state machines for AI) |
| **@langchain/google** | ^0.2.1 | Google Gemini model integration |
| **@langchain/mistralai** | ^1.2.0 | Mistral AI model integration |
| **@langchain/cohere** | ^1.1.0 | Cohere model integration |
| **dotenv** | ^17.4.2 | Loads .env secrets into process.env |
| **cors** | ^2.8.6 | Allows the frontend to talk to the backend |
| **zod** | ^4.4.3 | Schema validation & structured output |

---

## Key Design Patterns Used

1. **Separation of Concerns** — Each file does exactly one job
2. **Environment-based Configuration** — No secrets hardcoded in source files
3. **Parallel Execution** — Two AI models run at the same time (not sequentially)
4. **Graph-based AI Pipeline** — LangGraph models the workflow as nodes + edges
5. **Structured Output** — Gemini returns typed JSON, not free-form text
6. **ESModules** — The project uses modern `import/export` instead of old `require()`
