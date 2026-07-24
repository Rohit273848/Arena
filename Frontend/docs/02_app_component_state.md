# Chapter 02 — Root App Component & View State Routing
### File Covered: `src/app/App.jsx` and `src/app/App.module.css`

---

# SECTION 01 — `src/app/App.jsx`

## File Overview

**Why this file exists:**
`App.jsx` is the root orchestrator of the entire frontend. It acts as the central state hub and view router for the application.

**What problem it solves:**
Instead of requiring a heavy client-side router library (like React Router), `App.jsx` implements a clean, finite state machine pattern with four explicit view states (`idle`, `loading`, `results`, `error`). It handles prompt submission, manages network API communication with `/api/arena`, manages loading spinners, handles errors gracefully, and controls scrolling dynamics.

**When it is rendered or executed:**
`App.jsx` is rendered when `src/main.jsx` mounts `<App />` into the DOM. It remains mounted throughout the lifespan of the browser session.

**Which parts of the application use it:**
All child components (`Header`, `HeroSection`, `ChatInput`, `LoadingState`, `ResultsSection`, `SolutionCard`, `JudgeSection`) are rendered inside `App.jsx`.

---

## Big Picture

```
                                  App.jsx (State Hub)
                                           │
       ┌───────────────────┬───────────────┴───────────────┬───────────────────┐
       ▼                   ▼                               ▼                   ▼
[view === 'idle']   [view === 'loading']           [view === 'results']   [view === 'error']
  HeroSection         LoadingState                   ResultsSection         Error UI
  ChatInput           ChatInput (disabled)           ChatInput              ChatInput
```

---

## Responsibilities

✓ Define the application state machine enum (`VIEW.IDLE`, `VIEW.LOADING`, `VIEW.RESULTS`, `VIEW.ERROR`)  
✓ Store active view, current user question string, API data response object, and error messages  
✓ Execute `fetch('/api/arena')` HTTP POST request  
✓ Validate network response statuses and parse error JSON payloads  
✓ Auto-scroll results into viewport upon receiving API payload using `useRef`  
✓ Pass reset, submission, and retry handlers to child components

---

## Component Tree

```
<App>
 ├── <Header />
 ├── [VIEW.IDLE]
 │    └── <main.mainNoScroll>
 │         ├── <HeroSection />
 │         └── <ChatInput onSubmit={handleSubmit} loading={false} />
 ├── [VIEW.LOADING]
 │    └── <main.main>
 │         ├── <LoadingState question={question} />
 │         └── <ChatInput onSubmit={handleSubmit} loading={true} />
 ├── [VIEW.RESULTS]
 │    └── <main.main>
 │         ├── Toolbar (.newQuestionBtn & .questionPill)
 │         ├── <ResultsSection data={data} question={question} />
 │         └── <ChatInput onSubmit={handleSubmit} loading={false} />
 └── [VIEW.ERROR]
      └── <main.main>
           ├── Error Banner & Retry Buttons
           └── <ChatInput onSubmit={handleSubmit} loading={false} />
```

---

## Code Walkthrough

```javascript
import { useState, useRef } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ChatInput from '../components/ChatInput';
import LoadingState from '../components/LoadingState';
import ResultsSection from '../components/ResultsSection';
import styles from './App.module.css';

// Application states
const VIEW = {
  IDLE: 'idle',
  LOADING: 'loading',
  RESULTS: 'results',
  ERROR: 'error',
};

export default function App() {
  const [view, setView] = useState(VIEW.IDLE);
  const [question, setQuestion] = useState('');
  const [data, setData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const resultsRef = useRef(null);
```

### Lines 1–7: Imports
- `useState`, `useRef`: React hooks for local state management and DOM node reference tracking.
- Modular Component Imports: Brings in `Header`, `HeroSection`, `ChatInput`, `LoadingState`, and `ResultsSection`.
- `styles from './App.module.css'`: Scoped CSS Module containing layout rules.

### Lines 10–15: View State Constants Enum
- `const VIEW`: JavaScript freeze-like object preventing typos in state strings.
  - `IDLE`: Initial landing view (hero section + prompt suggestions).
  - `LOADING`: Active fetch state (skeleton loader + glowing battle ring).
  - `RESULTS`: Rendered comparison view (judge scorecards + solution cards).
  - `ERROR`: Network or server failure screen with retry action buttons.

### Lines 17–22: State Declarations & Ref Setup
- `view`: Current active screen state (defaults to `VIEW.IDLE`).
- `question`: String submitted by the user.
- `data`: Response object from backend containing solution 1, solution 2, and judge scores.
- `errorMsg`: String holding error failure explanations.
- `resultsRef`: React Ref attached to results container for smooth auto-scrolling.

---

### Lines 24–54: Submission & API Execution Handler

```javascript
  const handleSubmit = async (prompt) => {
    setQuestion(prompt);
    setView(VIEW.LOADING);
    setData(null);
    setErrorMsg('');

    try {
      const res = await fetch('/api/arena', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: prompt }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${res.status}`);
      }

      const result = await res.json();
      setData(result);
      setView(VIEW.RESULTS);

      // Scroll results into view
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
      setView(VIEW.ERROR);
    }
  };
```

**Step-by-Step Breakdown:**
1. **Immediate Optimistic UI Update**: Set `question`, update `view` to `VIEW.LOADING`, reset existing `data` and `errorMsg`.
2. **`fetch('/api/arena')`**: Issues an asynchronous HTTP POST request.
   - Body is serialized JSON: `{ question: prompt }`.
   - Headers specify `'Content-Type': 'application/json'`.
3. **Response Validation (`!res.ok`)**:
   - Checks if HTTP status code is outside the 200–299 range.
   - Attempts to parse backend error payload using `.catch(() => ({}))` to gracefully handle non-JSON error responses (e.g., 502 Bad Gateway HTML pages).
4. **Success State Transition**:
   - Sets `data` state with parsed JSON payload.
   - Switches `view` to `VIEW.RESULTS`.
   - Schedules a 100ms smooth scroll using `resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })`.
5. **Catch Error Transition**:
   - Catches network failures, offline states, or server exceptions.
   - Populates `errorMsg` and sets `view` to `VIEW.ERROR`.

---

### Lines 56–66: Reset & Retry Handlers

```javascript
  const handleReset = () => {
    setView(VIEW.IDLE);
    setQuestion('');
    setData(null);
    setErrorMsg('');
  };

  const handleRetry = () => {
    if (question) handleSubmit(question);
  };
```

- `handleReset`: Resets all states back to initial landing page parameters (`VIEW.IDLE`).
- `handleRetry`: Re-executes `handleSubmit(question)` using the last cached user prompt.

---

## Rendering Flow

```
1. App mounts with view = VIEW.IDLE
2. Renders <Header />, <HeroSection />, and <ChatInput loading={false} />
3. User types prompt and clicks Send or clicks a PromptCard
4. handleSubmit(prompt) fires
5. view changes to VIEW.LOADING -> React re-renders <LoadingState />
6. Fetch completes successfully -> view changes to VIEW.RESULTS -> React re-renders <ResultsSection />
7. setTimeout fires -> resultsRef.current.scrollIntoView() scrolls results smooth to top
```

---

## State Explanation

| State Variable | Type | Initial Value | Updated By | Description |
|---|---|---|---|---|
| `view` | `string` | `'idle'` | `setView()` in handlers | Controls which main screen view is rendered (`idle`, `loading`, `results`, `error`). |
| `question` | `string` | `''` | `setQuestion()` in `handleSubmit` | Stores active user prompt string across views. |
| `data` | `object \| null` | `null` | `setData()` in `handleSubmit` | Stores backend payload: `{ problem, solution_1, solution_2, judge }`. |
| `errorMsg` | `string` | `''` | `setErrorMsg()` in `handleSubmit` | Stores failure error message displayed on error screen. |

---

## Hooks Explanation

### `useState`
- **Why needed:** Tracks component state transitions (`view`, `question`, `data`, `errorMsg`) across re-renders.

### `useRef`
- **Why needed:** `resultsRef = useRef(null)` creates a mutable ref object attached to `<div className={styles.scrollContent} ref={resultsRef}>`.
- **Purpose:** Gives direct access to DOM node methods (`.scrollIntoView()`) without causing component re-renders.

---

## Styling Explanation (`App.module.css`)

- **`.app`**: Uses `display: flex; flex-direction: column; height: 100vh; overflow: hidden;` to lock the root container to the screen viewport height without horizontal scrollbars.
- **`.main` vs `.mainNoScroll`**:
  - `.main`: Enables vertical scrolling (`overflow-y: auto`) for long results.
  - `.mainNoScroll`: Locks scrolling (`overflow: hidden`) on landing hero screen for clean UI.
- **`.footer`**: Uses glassmorphism styling (`background: rgba(15, 23, 42, 0.9); backdrop-filter: blur(20px);`) to stick the chat input bar at the bottom with a frosted glass effect.

---

## Design Decisions

**Why State Machine Enum (`VIEW`) instead of Multiple Booleans (`isLoading`, `isError`)?**
- **Prevents Impossible States**: With boolean flags (`isLoading = true` and `isError = true`), components can enter invalid hybrid states. A state machine guarantees only one screen view is active at any time.

---

## Performance Notes
- DOM scrolling is delayed by `setTimeout(..., 100)` to ensure React finishes DOM node mounting before triggering `.scrollIntoView()`.

---

## Accessibility Notes
- Action buttons (`new-question-btn`, `retry-btn`, `back-home-btn`) have explicit element IDs and visible text labels.

---

## Security Notes
- Input prompt is passed safely via `JSON.stringify({ question: prompt })` preventing body injection.

---

## Best Practices Used
✅ Finite State Machine Enum architecture  
✅ Glassmorphism UI with CSS Module scoping  
✅ Defensive error parsing (`res.json().catch(...)`)  
✅ Ref-based DOM viewport scrolling  

---

## Common Mistakes
- **Forgetting `return;` or missing catch handlers on JSON parsing**: `res.json()` can throw if response is non-JSON HTML (502 Proxy Error). The `.catch(() => ({}))` pattern avoids uncaught promise rejections.

---

## Improvements
### Easy
- Add keyboard shortcut (`Esc` key) to reset back to idle state from results view.

---

## Revision Notes
```
App.jsx = Central Router & State Machine
4 View States: IDLE, LOADING, RESULTS, ERROR
handleSubmit() -> fetch('/api/arena') -> updates data & view
useRef(resultsRef) -> auto smooth scroll to top of results
```

---

## Memory Tricks
- `App.jsx` is the **traffic conductor** of the application. It directs users to the landing terminal (`IDLE`), waiting room (`LOADING`), victory podium (`RESULTS`), or help desk (`ERROR`).

---

## Interview Explanation
> "`src/app/App.jsx` acts as our root state hub and view router. Instead of bringing in React Router for a single-page view, we implement a finite state machine enum (`VIEW.IDLE`, `VIEW.LOADING`, `VIEW.RESULTS`, `VIEW.ERROR`). When a user submits a prompt, `handleSubmit` sets state to `LOADING` and posts JSON to `/api/arena`. Upon receiving the AI payload, it stores the results, transitions to `RESULTS`, and uses a React `useRef` to smoothly scroll the results container into view."
