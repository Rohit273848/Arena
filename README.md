# AI Arena ⚔️
> **Compare AI Models Side by Side with an Autonomous AI Judge.**

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![React](https://img.shields.io/badge/React-19.1.1-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-26-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.2.1-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0.2-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![LangChain](https://img.shields.io/badge/LangChain-1.5.3-1C3C3C?logo=langchain&logoColor=white)](https://www.langchain.com/)

---

## 📌 Project Overview

**AI Arena** is a full-stack, state-of-the-art web application designed to benchmark and compare Large Language Model (LLM) responses side-by-side. 

When a user submits a technical or programming prompt:
1. The backend orchestrates a graph-based AI pipeline powered by **LangGraph**.
2. **Mistral AI** (`mistral-medium-latest`) and **Cohere** (`command-a-03-2025`) execute concurrently in parallel to generate independent solutions.
3. A third model, **Google Gemini** (`gemini-flash-latest`), acts as an **autonomous AI Judge**. It reviews both solutions, evaluates code quality, assigns numerical scores (0–10), and produces structured reasoning for its verdict.
4. The React frontend dynamically renders the responses side by side with real-time markdown parsing, syntax highlighting, progress bars, and scorecards.

---

## 🖼️ Screenshots

![Landing View](Home.png)
*Figure 1: Idle Landing View with Curated Prompt Chips.*

![Battle Loading State](loading.png)
*Figure 2: Loading State with Skeleton Shimmer and Battle Animation.*

![Side-by-Side Comparison & Verdict](result.png)
*Figure 3: Arena Comparison View with AI Judge Scorecards and Syntax Highlighting.*

---

## ✨ Features

### 🧠 AI & Workflow Features
- **Concurrent Multi-Model Execution**: Queries Mistral AI and Cohere simultaneously using `Promise.all()` to minimize total request latency.
- **Autonomous AI Judge**: Uses Google Gemini Flash to objectively evaluate solutions.
- **Guaranteed Structured Output**: Enforces strict JSON response schemas (`zod` + `providerStrategy`) for AI judge scores and reasoning.
- **Graph-Based Pipeline**: LangGraph (`StateGraph`) manages node state, execution flow, and data passing between models.

### 🎨 UI & UX Features
- **Finite State Machine Architecture**: Seamless view routing (`IDLE`, `LOADING`, `RESULTS`, `ERROR`) without full page reloads.
- **Markdown & Code Highlighting**: Uses `react-markdown` and `react-syntax-highlighter` with Prism `oneDark` theme and `'JetBrains Mono'` typography.
- **Auto-Expanding Chat Input**: Textarea dynamically adjusts height up to 200px based on content (`scrollHeight`).
- **1-Click Copy Code**: Built-in clipboard copying with visual feedback checks.
- **Glassmorphism Aesthetic**: Modern dark theme with CSS backdrop blurs, glow radial gradients, and fluid CSS micro-animations.

### ⚙️ Backend Features
- **Express 5 REST API**: High-performance asynchronous endpoint routing.
- **Input Guard Validation**: Sanitizes and validates user questions before invoking AI APIs.
- **Centralized Environment Configuration**: Encapsulates secret key retrieval using `dotenv`.
- **CORS Support**: Whitelists frontend origins (`localhost:5173`, `5174`, `5175`).

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 7](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & CSS Modules (`.module.css`)
- **Markdown Parsing**: `react-markdown` & `remark-gfm`
- **Syntax Highlighting**: `react-syntax-highlighter` & `highlight.js`
- **Icons**: `lucide-react`

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express 5](https://expressjs.com/)
- **Language**: [TypeScript 7](https://www.typescriptlang.org/)
- **Execution Tool**: `tsx` (TypeScript Execute with Hot Reload)
- **Validation**: [Zod](https://zod.dev/)
- **Environment Management**: `dotenv`
- **Cross-Origin Handling**: `cors`

### AI & Pipeline Orchestration
- **Framework**: [LangChain](https://www.langchain.com/) & [LangGraph](https://www.langchain.com/langgraph)
- **AI Providers**:
  - **Google Gemini**: `@langchain/google` (Model: `gemini-flash-latest` — *Role: AI Judge*)
  - **Mistral AI**: `@langchain/mistralai` (Model: `mistral-medium-latest` — *Role: Contestant 1*)
  - **Cohere**: `@langchain/cohere` (Model: `command-a-03-2025` — *Role: Contestant 2*)

### Database & Auth
- *Not currently implemented.* (The application operates state-free per session).

---

## 🏗️ Architecture

```
                                  +-----------------------+
                                  |     User Browser      |
                                  | (React 19 / Vite App) |
                                  +-----------+-----------+
                                              |
                                     POST /api/arena
                                              |
                                              v
                                  +-----------------------+
                                  |     Express Server    |
                                  |   (server.ts / app.ts)|
                                  +-----------+-----------+
                                              |
                                        runGraph(prompt)
                                              |
                                              v
                                 +-------------------------+
                                 |   LangGraph AI Pipeline |
                                 |       (graph.ai.ts)     |
                                 +------------+------------+
                                              |
                                              v
                                  +-----------------------+
                                  |     solutionNode      |
                                  |   (Promise.all([..])  |
                                  +-----+-----------+-----+
                                        |           |
                     +------------------+           +-------------------+
                     |                                                  |
                     v                                                  v
         +-----------------------+                          +-----------------------+
         |      Mistral AI       |                          |        Cohere         |
         | (mistral-medium-latest|                          |   (command-a-03-2025) |
         +-----------+-----------+                          +-----------+-----------+
                     |                                                  |
                     +------------------+           +-------------------+
                                        |           |
                                        v           v
                                  +-----------------------+
                                  |       judgeNode       |
                                  | (Google Gemini Flash) |
                                  +-----------+-----------+
                                              |
                                   Structured JSON Output
                                   (Scores & Reasoning)
                                              |
                                              v
                                  +-----------------------+
                                  |  JSON Client Response |
                                  +-----------------------+
```

---

## 📂 Folder Structure

```
Arena/
├── Backend/                        ← Express 5 & LangGraph TypeScript Server
│   ├── .env                        ← Local secrets (API keys)
│   ├── .gitignore                  ← Git exclusion rules
│   ├── package.json                ← Dependencies & scripts ("type": "module")
│   ├── server.ts                   ← HTTP Server entry point (port 3000)
│   ├── tsconfig.json               ← TypeScript compiler settings ("module": "nodenext")
│   ├── docs/                       ← Comprehensive Backend Handbook
│   └── src/
│       ├── app.ts                  ← Express application routes & CORS middleware
│       ├── config/
│       │   └── config.ts           ← Centralized Dotenv secret wrapper
│       └── ai/
│           ├── model.ai.ts         ← LangChain AI model factory instances
│           └── graph.ai.ts         ← LangGraph workflow (solutionNode & judgeNode)
│
└── Frontend/                       ← React 19 & Vite Web Application
    ├── index.html                  ← SPA DOM mount point
    ├── package.json                ← Dependencies & scripts
    ├── vite.config.js              ← Dev server proxy configuration (/api -> :3000)
    ├── docs/                       ← Comprehensive Frontend Handbook
    └── src/
        ├── main.jsx                ← React 19 createRoot bootstrapper
        ├── index.css               ← Design tokens, CSS variables & global styles
        ├── app/
        │   ├── App.jsx             ← Core State Machine Router & API Handler
        │   └── App.module.css      ← Layout styles
        └── components/
            ├── Header.jsx          ← Navigation header with live status badge
            ├── HeroSection.jsx     ← Hero landing view with battle visualization
            ├── ChatInput.jsx       ← Auto-expanding controlled input & chips
            ├── LoadingState.jsx    ← Skeleton loading shimmer & status ring
            ├── ResultsSection.jsx  ← Arena layout grid for solutions & judge
            ├── SolutionCard.jsx    ← Solution panel with copy & expand actions
            ├── JudgeSection.jsx    ← Winner trophy banner & score progress bars
            ├── PromptCard.jsx      ← Collapsible prompt code view
            └── MarkdownRenderer.jsx← Syntax highlighter & markdown parser
```

---

## 🚀 Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- `npm` or `yarn`
- API Keys for Google Gemini, Mistral AI, and Cohere.

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-username/ai-arena.git
cd ai-arena
```

### Step 2: Backend Setup
```bash
# Navigate to Backend folder
cd Backend

# Install dependencies
npm install

# Create .env file at Backend root
touch .env
```

Add your secret API keys to `Backend/.env`:
```env
GOOGLE_API_KEY=your_google_gemini_api_key_here
MISTRAL_API_KEY=your_mistral_api_key_here
COHERE_API_KEY=your_cohere_api_key_here
```

### Step 3: Frontend Setup
```bash
# Navigate to Frontend folder (from project root)
cd ../Frontend

# Install dependencies
npm install
```

---

## 🔑 Environment Variables

The backend relies on the following environment variables defined in `Backend/.env`:

| Variable | Purpose | Required | Example |
|---|---|---|---|
| `GOOGLE_API_KEY` | Authenticates requests to Google Gemini Flash (AI Judge) | Yes | `AIzaSyD...` |
| `MISTRAL_API_KEY` | Authenticates requests to Mistral AI (`mistral-medium-latest`) | Yes | `JdIkyg...` |
| `COHERE_API_KEY` | Authenticates requests to Cohere (`command-a-03-2025`) | Yes | `cohere_vL...` |

> ⚠️ **Security Warning**: Never commit your `.env` file to Git. Both `.env` and `node_modules` are excluded via `.gitignore`.

---

## 💻 Running the Project

### Running in Development Mode

1. **Start the Backend Server**:
   ```bash
   cd Backend
   npm run dev
   ```
   *The server starts on `http://localhost:3000` with hot-reloading via `tsx`.*

2. **Start the Frontend Development Server**:
   ```bash
   cd Frontend
   npm run dev
   ```
   *Vite starts the frontend on `http://localhost:5173`. Requests to `/api/*` are proxied automatically to `http://localhost:3000`.*

---

## 📡 API Documentation

### `POST /api/arena`

Submits a technical prompt to the AI Arena workflow.

#### Request Headers
```http
Content-Type: application/json
```

#### Request Payload
```json
{
  "question": "Write a binary search implementation in Python."
}
```

#### Response Payload (Status 200 OK)
```json
{
  "problem": "Write a binary search implementation in Python.",
  "solution_1": "def binary_search(arr, target):\n    low = 0\n    high = len(arr) - 1\n    ...",
  "solution_2": "def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    ...",
  "judge": {
    "solution_1_score": 9.5,
    "solution_2_score": 8.5,
    "solution_1_reasoning": "Mistral AI provided clean docstrings and boundary checks.",
    "solution_2_reasoning": "Cohere provided a solid implementation but omitted time complexity notes."
  }
}
```

#### Error Response (Status 400 Bad Request)
```json
{
  "error": "A non-empty 'question' field is required."
}
```

---

## 🔄 Request Data Flow

```
1. User types prompt -> Clicks "Send" or presses Enter
2. Frontend (App.jsx) -> Sets view state to LOADING
3. Frontend -> Issues POST request to /api/arena
4. Vite Proxy -> Forwards request from localhost:5173 to localhost:3000
5. Express Router (app.ts) -> Validates question payload
6. LangGraph (graph.ai.ts) -> Triggers graph.invoke({ problem })
7. solutionNode -> Invokes Mistral AI and Cohere in parallel via Promise.all()
8. judgeNode -> Passes prompt + solution_1 + solution_2 to Google Gemini Flash
9. Gemini -> Evaluates solutions and returns structured Zod JSON
10. Express Router -> Sends combined JSON payload to Frontend
11. Frontend -> Updates data state, switches view state to RESULTS, and smooth-scrolls results into view
```

---

## 💡 Design Decisions & Trade-Offs

- **Why LangGraph over raw API chains?**: LangGraph models workflow steps as explicit graph nodes (`START` -> `solution` -> `judgenode` -> `END`). This makes adding pre-processing, guardrails, or extra judge nodes structured and maintainable.
- **Why `Promise.all()` for solution generation?**: Invoking LLMs sequentially would double user waiting time (~10s). Concurrent execution cuts waiting time down to the slowest model (~5s).
- **Why Zod Structured Output (`providerStrategy`) for Gemini?**: Requesting free-form text evaluation from LLMs leads to fragile regex parsing errors. Forcing Zod schema compliance guarantees non-null numerical scores (`0–10`) and clean reasoning text.
- **Why Finite State Machine Enum (`VIEW.IDLE`, `VIEW.LOADING`, `RESULTS`, `ERROR`)?**: Prevents invalid UI states (e.g. showing loading indicators while error screens are visible).

---

## 🛡️ Security Measures

- **Input Validation**: Rejects empty strings, non-string types, or whitespace-only prompts with HTTP 400.
- **CORS Origin Whitelisting**: Restricted to specified localhost development ports.
- **Server-Side Key Isolation**: API keys exist solely in Node.js server environment memory; keys are never sent to client browsers.
- **Link Security**: Parsed markdown links render with `target="_blank"` and `rel="noopener noreferrer"` to prevent window hijacking.

---

## 🧪 Testing

The repository currently contains placeholder test scripts (`"test": "echo \"Error: no test specified\" && exit 1"`). 

*Automated test suites (Jest/Vitest) are listed under future improvements.*

---

## 🚀 Production Deployment

For complete, beginner-friendly, step-by-step production deployment documentation (deploying the React 19 Frontend to **Vercel** and Node.js / LangGraph Backend to **Render**), refer to the comprehensive [**Deployment Guide (DEPLOYMENT.md)**](DEPLOYMENT.md).

---

## 📈 Future Improvements

### Planned
- [ ] Add request rate limiting (`express-rate-limit`) to prevent API quota exhaustion.
- [ ] Add maximum input prompt length validation (e.g., max 2,000 characters).
- [ ] Implement model selector dropdowns allowing users to pick custom contestant models.

### Ideas & Architecture Enhancements
- [ ] **Streaming Responses**: Use Server-Sent Events (SSE) to stream token responses in real-time as models generate text.
- [ ] **Conversation Persistence**: Add database integration (PostgreSQL / MongoDB) to save battle histories and share shareable battle links.
- [ ] **User Authentication**: Implement JWT/OAuth authentication for personal saved prompt history.

---

## 🎓 Learning Outcomes

Building this project demonstrates mastery in:
- **Full-Stack Orchestration**: Connecting a React 19 frontend to an Express 5 backend with dev proxies.
- **Multi-LLM Integration**: Working with distinct AI APIs (Google, Mistral, Cohere) under LangChain adapters.
- **AI Agent & State Machine Architecture**: Using LangGraph graph nodes and state schemas for AI agent pipelines.
- **State Management**: Managing complex async UI state machines in React without external bloat.
- **Modern CSS Engineering**: Using CSS Modules, CSS Variables, glassmorphism UI, and keyframe animations.

---

## 🤝 Contributing

Contributions are welcome! To contribute:
1. Fork the project repository.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the **ISC License** — see the [`package.json`](Backend/package.json) file for details.

---

## 👤 Author

**Rohit**  
- **GitHub**: [github.com/Rohit273848](https://github.com/Rohit273848)  
- **LinkedIn**: *(Add LinkedIn Link)*  
- **Portfolio**: *(Add Portfolio Link)*  

---

<p center align="center">
  <i>Built with ❤️ using React 19, Express 5, LangGraph, and Modern AI Models.</i>
</p>
