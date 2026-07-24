# Section 05 — `server.ts`
# Section 06 — `src/app.ts`

---

# SECTION 05 — `server.ts`

## File Contents

```typescript
import app from "./src/app.js";

app.listen(3000, () => {
    console.log("Server run on port 3000");
})
```

---

## File Overview

**Why does this file exist?**

Imagine you open a restaurant. Two things need to happen:
1. You hire and train all your staff, set up the kitchen, create the menu — **that's `app.ts`**.
2. You open the front door and announce "We're open!" — **that's `server.ts`**.

`server.ts` is the **entry point** of the backend. It's the first file that runs when you execute `npm run dev`. Its only job is to tell the Express application to start listening for incoming network connections on a specific port.

**What problem does it solve?**

It separates the *configuration of the app* (done in `app.ts`) from the *starting of the server* (done here). This separation is important for:
- **Testing**: You can import `app` in tests without actually starting a server.
- **Clarity**: The entry point is a distinct, simple file.

**When does it run?**

It's the first file executed. `tsx watch server.ts` starts here.

**Who uses it?**

- Node.js executes it at startup.
- The `dev` script in `package.json` points to it.

---

## Big Picture

```
npm run dev
     │
     ▼
tsx watch server.ts   ← YOU ARE HERE
     │
     │  import app from "./src/app.js"
     ▼
src/app.ts             ← Loads Express app with routes + middleware
     │
     ▼
app.listen(3000)       ← Opens port 3000 for HTTP connections
     │
     ▼
Network Interface      ← Your machine starts accepting HTTP requests
     │
     ▼
Browser/Frontend       ← Can now connect to http://localhost:3000
```

---

## Responsibilities

✓ Import the configured Express application  
✓ Tell the application to start listening on port 3000  
✓ Log a confirmation message to the terminal

---

## Code Walkthrough

### Line 1: The Import

```typescript
import app from "./src/app.js";
```

**What it does:**
- Brings in the Express application object that was created and configured in `src/app.ts`.
- The `default` import (no curly braces) means `app.ts` exports one main thing as its default export.

**Why `.js` extension instead of `.ts`?**
- This seems strange. We're importing from `app.ts`, but the extension is `.js`.
- This is required by Node.js's ESModule system when `"module": "nodenext"` is set in `tsconfig.json`.
- At runtime, TypeScript files are compiled to JavaScript. The actual file will be `app.js`. Node.js's ESM requires you to write the extension as it will exist at runtime.
- TypeScript is smart enough to know you mean `app.ts` when you write `app.js` — it resolves it correctly during development.
- If you wrote `"./src/app"` without an extension, you'd get a runtime error with `nodenext` module mode.

---

### Lines 3-5: Starting the Server

```typescript
app.listen(3000, () => {
    console.log("Server run on port 3000");
})
```

**What is `app.listen()`?**

`app.listen()` is an Express method that:
1. Creates a TCP (Transmission Control Protocol) server.
2. Binds it to port 3000 on your machine.
3. Starts listening for incoming HTTP connections.

Think of it like this: Your computer has **65,535 "doors" (ports)**. Applications open specific doors to listen for traffic. `listen(3000)` opens door number 3000 and says: "Anyone who knocks on door 3000, I'll answer."

**What is a Port?**

A port is a numbered channel on your computer's network interface. Different applications use different ports:
- Port 80: HTTP websites
- Port 443: HTTPS websites
- Port 3000: This Express server (by convention for development)
- Port 5173: Vite (the frontend dev server)

**Why port 3000?**
- Convention for Node.js development servers. Not mandatory, but universally understood.
- The frontend (on port 5173) makes requests to `http://localhost:3000`.

**The callback function `() => { console.log(...) }`**

- This function runs **once** when the server successfully starts and is ready to accept connections.
- It's a confirmation that everything loaded correctly.
- `"Server run on port 3000"` — note: minor grammar issue, should be "Server running on port 3000."

**What does `app.listen()` return?**
- It returns an `http.Server` instance — the raw Node.js server object.
- In this code, the return value is ignored.
- In more advanced setups, you'd store it to gracefully shut down the server: `const server = app.listen(3000); process.on('SIGTERM', () => server.close())`.

---

## Data Flow

```
tsx executes server.ts
        │
        ▼
import app ← Triggers app.ts to execute, creating the Express app
        │
        ▼
app.listen(3000)
        │
        ▼
Node.js opens a TCP socket on port 3000
        │
        ▼
Callback fires: console.log("Server run on port 3000")
        │
        ▼
Server waits... (event loop keeps it alive)
        │
        ▼ (when a request arrives)
Express routes the request through app.ts middleware and handlers
```

---

## Interview Questions

### Basic
- **Q: What is the entry point of this backend application?**
  - A: `server.ts`. It imports the Express app and calls `app.listen()` to start accepting HTTP connections on port 3000.

- **Q: What is a port?**
  - A: A numbered channel on a computer's network interface. Applications use specific ports to listen for incoming network traffic. This server uses port 3000.

### Intermediate
- **Q: Why is the server creation separated from the app configuration?**
  - A: Separation of concerns. `app.ts` handles application configuration (routes, middleware). `server.ts` handles the act of starting the server. This makes `app` importable in unit tests without actually starting a live server.

- **Q: Why does the import use `.js` extension for a TypeScript file?**
  - A: Because `"module": "nodenext"` in `tsconfig.json` requires explicit file extensions as they will exist at runtime. TypeScript compiles `.ts` to `.js`, so the import path must use `.js`. TypeScript resolves the import to the `.ts` source during compilation.

### Advanced
- **Q: What does `app.listen()` return and how would you use it for graceful shutdown?**
  - A: It returns an `http.Server` instance. For graceful shutdown, you'd store it and call `server.close()` when receiving termination signals (SIGTERM/SIGINT), allowing in-flight requests to complete before the process exits.

---

## Security Notes

- ⚠️ The port (`3000`) is hardcoded. In production, this should come from an environment variable: `process.env.PORT || 3000`. Cloud platforms (Heroku, Railway, etc.) assign dynamic ports via `process.env.PORT`.
- ⚠️ There's no HTTPS here — the server runs plain HTTP. In production, HTTPS would be handled by a reverse proxy (nginx, Caddy) or a cloud load balancer in front of this server.

---

## Improvements

### Easy
- Fix the console message: `"Server running on port 3000"` (grammar)

### Medium
- Read port from environment: `const PORT = process.env.PORT ?? 3000`
- Log when server starts with useful info: host, port, environment (dev/prod)

### Advanced
- Implement graceful shutdown:
  ```typescript
  const server = app.listen(PORT, () => { ... });
  process.on('SIGTERM', () => server.close(() => process.exit(0)));
  ```

---

## Revision Notes (1 minute)

```
server.ts = Entry point. Simple. Does two things only:
1. Import the Express app from app.ts
2. Call app.listen(3000) to start accepting connections

Why .js extension on .ts import? → nodenext module mode requires runtime extensions
Why separate from app.ts? → So app can be tested without starting a real server
Port 3000 → Convention for Node.js dev servers
```

---

## Memory Trick

- `server.ts` is like pressing the **power button** on a fully assembled computer. The computer (app.ts) is already built — `server.ts` just turns it on.

---

## Interview Explanation

> "Our entry point is `server.ts`. It's intentionally minimal — it just imports the Express application object from `app.ts` and calls `app.listen(3000)` to start accepting HTTP connections. We deliberately separate the app configuration from the server startup so that `app.ts` can be imported in unit tests without binding to a real network port. In production, I'd read the port from `process.env.PORT` since cloud platforms assign ports dynamically, and I'd add graceful shutdown handling."

---

---

# SECTION 06 — `src/app.ts`

## File Contents

```typescript
import express from "express";
import cors from "cors";
import runGraph from "./ai/graph.ai.js";

const app = express();

// Middleware
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
  methods: ["GET", "POST"],
  credentials: true,
}));
app.use(express.json());

// Health check
app.get("/", (_req, res) => {
  res.json({ status: "ok", message: "AI Arena backend is running" });
});

// Main arena endpoint
app.post("/api/arena", async (req, res) => {
  const { question } = req.body as { question?: string };

  if (!question || typeof question !== "string" || question.trim().length === 0) {
    res.status(400).json({ error: "A non-empty 'question' field is required." });
    return;
  }

  try {
    const result = await runGraph(question.trim());
    res.json(result);
  } catch (err: unknown) {
    console.error("[/api/arena] Error:", err);
    const message = err instanceof Error ? err.message : "Unknown error occurred";
    res.status(500).json({ error: message });
  }
});

export default app;
```

---

## File Overview

**Why does this file exist?**

This file is the **control tower** of the backend. It:
1. Creates the Express application
2. Sets up **middleware** (reusable processing layers)
3. Defines **routes** (what URLs the server responds to)
4. Connects incoming requests to the AI pipeline

Think of this file as the **manager** of a business. When a customer (HTTP request) walks in, the manager:
1. Checks if the customer is allowed in (CORS)
2. Makes sure they brought the right paperwork (JSON body parsing)
3. Directs them to the right department (routing)
4. Handles any problems that arise (error handling)

**When does it run?**

When `server.ts` imports `app`, this file executes — setting up the entire Express application before the server starts listening.

---

## Big Picture

```
HTTP Request from Frontend
         │
         ▼
┌────────────────────────────────────────┐
│              app.ts                    │
│                                        │
│  ┌─────────────────────────────────┐   │
│  │ Middleware Layer 1: CORS        │   │
│  │ "Is this frontend allowed?"     │   │
│  └─────────────────────────────────┘   │
│                  │                     │
│  ┌─────────────────────────────────┐   │
│  │ Middleware Layer 2: JSON Parser │   │
│  │ "Convert request body to JS"   │   │
│  └─────────────────────────────────┘   │
│                  │                     │
│  ┌─────────────────────────────────┐   │
│  │ Route: GET /                    │   │ ← Health check
│  │ Route: POST /api/arena          │   │ ← Main AI endpoint
│  └─────────────────────────────────┘   │
│                  │                     │
└──────────────────┼─────────────────────┘
                   │
                   ▼
            graph.ai.ts (AI pipeline)
```

---

## Responsibilities

✓ Create the Express application instance  
✓ Configure CORS (allow specific frontend origins)  
✓ Parse JSON request bodies  
✓ Provide a health check endpoint (`GET /`)  
✓ Validate incoming question data  
✓ Call the AI pipeline with the validated question  
✓ Return AI results to the client  
✓ Handle and format errors  
✓ Export the app for use in `server.ts`

---

## Code Walkthrough

### Lines 1-3: Imports

```typescript
import express from "express";
import cors from "cors";
import runGraph from "./ai/graph.ai.js";
```

**`import express from "express"`**
- Imports the Express framework.
- `express` is the default export — a factory function that creates Express applications.
- Without Express, you'd have to use Node.js's raw `http` module, which is much more complex.

**`import cors from "cors"`**
- Imports the CORS middleware package.
- CORS = Cross-Origin Resource Sharing — the browser security policy that controls which websites can make requests to which servers.

**`import runGraph from "./ai/graph.ai.js"`**
- Imports the AI pipeline function from `graph.ai.ts`.
- This is the function that runs the entire Mistral → Cohere → Gemini workflow.
- The whole complexity of the AI pipeline is hidden behind this single import.

---

### Line 5: Creating the Express Application

```typescript
const app = express();
```

**What is `express()`?**
- `express` (the import) is a function. Calling it creates an **application object** — a fully configured HTTP request handler.
- `app` is now an object with methods like `.use()`, `.get()`, `.post()`, `.listen()`.
- Everything else in this file is configuring `app` or adding routes to `app`.

**Analogy:**
- `express()` is like calling `new Restaurant()`.
- `app` is your restaurant object. Now you hire staff, create the menu, and set the opening hours.

---

### Lines 7-12: CORS Middleware

```typescript
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
  methods: ["GET", "POST"],
  credentials: true,
}));
```

**What is Middleware?**

Middleware is a function that runs **between** a request arriving at the server and the final route handler responding to it. It's like a security guard, receptionist, and translator all in one — the request passes through each one in sequence.

Express middlewares are functions with the signature: `(req, res, next) => { }`. They can:
- Modify the request
- Modify the response
- Call `next()` to pass to the next middleware
- Send a response and stop the chain

**`app.use()`** — Registers a middleware to run on ALL routes.

**What is CORS?**

The browser has a built-in security policy called the **Same-Origin Policy**. It says:
- "A webpage at `http://localhost:5173` can only make requests to `http://localhost:5173`."
- Requests to a different origin (different domain, port, or protocol) are **blocked by the browser**.

Without CORS configured:
- Your frontend (`localhost:5173`) tries to call backend (`localhost:3000`)
- Browser says: **BLOCKED. Different port = different origin.**

The `cors` middleware adds HTTP headers to the response:
```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET, POST
```

Now the browser says: "OK, the server explicitly allows this origin. Proceeding."

**Breaking Down the Configuration:**

```typescript
origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
```
- Only these three origins are allowed to make requests.
- `5173` is Vite's default port. `5174` and `5175` are fallback ports Vite uses if 5173 is occupied.
- Any other origin gets a CORS error.

```typescript
methods: ["GET", "POST"],
```
- Only GET and POST HTTP methods are allowed.
- PUT, DELETE, PATCH would be blocked.

```typescript
credentials: true,
```
- Allows the browser to send **cookies** and **HTTP authentication headers** with cross-origin requests.
- Required if the frontend sends credentials (session cookies, auth tokens) with requests.
- In this project, it's set but the frontend doesn't currently use credentials — it's forward-looking.

**What happens if CORS is not configured?**
- The frontend can still send the request.
- The server still processes it.
- But the browser **blocks the response** from reaching the frontend JavaScript.
- The developer sees a `CORS error` in the browser console, which is confusing because the server DID receive the request.

---

### Line 13: JSON Body Parser

```typescript
app.use(express.json());
```

**What problem does this solve?**

When the frontend sends a POST request with a body:
```json
{ "question": "What is machine learning?" }
```

The body arrives at the server as a raw byte stream (essentially, text). Without parsing, `req.body` is `undefined`.

`express.json()` is a built-in Express middleware that:
1. Reads the raw request body.
2. Checks if the `Content-Type` header is `application/json`.
3. Parses the JSON text into a JavaScript object.
4. Attaches it to `req.body`.

After this middleware runs, `req.body` equals `{ question: "What is machine learning?" }`.

**Without `express.json()`:**
- `req.body` is `undefined`.
- `req.body.question` throws a TypeError.
- The server crashes or returns wrong responses.

---

### Lines 15-18: Health Check Route

```typescript
app.get("/", (_req, res) => {
  res.json({ status: "ok", message: "AI Arena backend is running" });
});
```

**What is a route?**

A route defines: "When the server receives a request with THIS HTTP method and THIS URL path, run THIS function."

**`app.get("/", ...)`** — Handles HTTP GET requests to the root URL (`/`).

**`(_req, res)`** — The handler receives two parameters:
- `req` — the request object (prefixed with `_` because it's unused here — this is TypeScript/ESLint convention for intentionally unused variables)
- `res` — the response object (used to send data back)

**What is a health check?**

A health check is a simple endpoint that:
- Returns quickly with a success response
- Confirms the server is alive and running
- Used by monitoring tools, load balancers, and Docker health checks to verify the server is healthy
- If this endpoint doesn't respond, infrastructure automation knows something is wrong

**`res.json({ status: "ok", message: "AI Arena backend is running" })`**
- Serializes the JavaScript object to JSON text.
- Sets the `Content-Type: application/json` header.
- Sends the response with HTTP status 200 (OK).

---

### Lines 20-37: The Main Arena Endpoint

```typescript
app.post("/api/arena", async (req, res) => {
  const { question } = req.body as { question?: string };

  if (!question || typeof question !== "string" || question.trim().length === 0) {
    res.status(400).json({ error: "A non-empty 'question' field is required." });
    return;
  }

  try {
    const result = await runGraph(question.trim());
    res.json(result);
  } catch (err: unknown) {
    console.error("[/api/arena] Error:", err);
    const message = err instanceof Error ? err.message : "Unknown error occurred";
    res.status(500).json({ error: message });
  }
});
```

This is the **core** of the entire backend. Let's go through every line.

---

**`app.post("/api/arena", async (req, res) => { ... })`**

- Registers a handler for `POST` requests to the `/api/arena` path.
- `async` — This function is asynchronous because it `await`s the AI pipeline, which takes time (network calls to AI providers).
- The URL pattern follows REST conventions: `/api` prefix indicates it's an API endpoint (not a web page), `/arena` describes what it does.

---

**`const { question } = req.body as { question?: string };`**

Breaking this down:

- **`req.body`** — The parsed JSON body from the request.
- **`as { question?: string }`** — TypeScript type assertion. We're telling TypeScript: "Treat this as an object that might have a `question` property of type string." The `?` means it's optional (might not be there).
- **`const { question } = ...`** — Destructuring. Extracts the `question` property from the body object.

**Why `?` (optional)?**

Because the body could be anything. The client might send `{}` (no question), or `{ question: 123 }` (wrong type), or `{ question: "" }` (empty). TypeScript marks it optional so we're forced to check before using it.

**Why `as { question?: string }` instead of a proper type?**

This is a type assertion (a "trust me, TypeScript") rather than real validation. In a more robust setup, you'd use Zod to validate the body shape. This is a potential improvement.

---

**The Validation Block:**

```typescript
if (!question || typeof question !== "string" || question.trim().length === 0) {
  res.status(400).json({ error: "A non-empty 'question' field is required." });
  return;
}
```

This is a **guard clause** — checking for invalid input before doing any real work. Let's analyze each condition:

**`!question`**
- `!question` is `true` when `question` is `undefined`, `null`, `""`, `0`, or `false`.
- Handles the case where the client didn't send a `question` field at all.

**`typeof question !== "string"`**
- Even if `question` exists, it might not be a string.
- A client could send `{ "question": 42 }` — a number.
- This check ensures we have an actual string.

**`question.trim().length === 0`**
- `.trim()` removes whitespace from both ends of a string.
- `"   ".trim()` → `""` → length is 0.
- Handles the case where the client sends whitespace-only input like `{ "question": "   " }`.

**`res.status(400).json({ error: "..." })`**
- HTTP 400 = "Bad Request" — the client sent something invalid.
- The error message tells the client exactly what was wrong.

**`return;`**
- Critical! Without `return`, execution continues to the `try` block even after sending a response.
- In Express, sending two responses causes an error: "Cannot set headers after they are sent to the client."
- The `return` ensures we exit the handler immediately.

---

**The Try-Catch Block:**

```typescript
try {
  const result = await runGraph(question.trim());
  res.json(result);
} catch (err: unknown) {
  console.error("[/api/arena] Error:", err);
  const message = err instanceof Error ? err.message : "Unknown error occurred";
  res.status(500).json({ error: message });
}
```

**`question.trim()`**
- Even if the question has leading/trailing whitespace, we clean it before passing to the AI.
- E.g., `"  What is AI?  "` becomes `"What is AI?"`.

**`await runGraph(question.trim())`**
- Calls the AI pipeline defined in `graph.ai.ts`.
- `await` pauses execution here until the AI pipeline completes (which could take several seconds as it calls multiple AI APIs in sequence).
- `result` is the final state object containing both AI answers and the judge's scores.

**`res.json(result)`**
- Sends the result as JSON to the client.
- The entire AI arena result (solutions + judge scores) is returned.

**The Error Handler:**

```typescript
} catch (err: unknown) {
```
- `err: unknown` — TypeScript 4+ best practice. Instead of `err: any` (which bypasses type safety), `unknown` forces you to check the type before using it.

```typescript
const message = err instanceof Error ? err.message : "Unknown error occurred";
```
- `instanceof Error` checks if the caught value is an actual Error object (which has a `.message` property).
- The ternary: "If it's an Error, use its message. Otherwise, use a generic message."
- Why? In JavaScript, you can `throw` anything — not just Error objects. Someone could `throw "some string"` or `throw 42`. This handles those cases safely.

```typescript
res.status(500).json({ error: message });
```
- HTTP 500 = "Internal Server Error" — something went wrong on the server's side.
- This covers all unexpected failures: network errors calling AI APIs, AI service downtime, etc.

**`console.error("[/api/arena] Error:", err)`**
- Logs the full error to the terminal for debugging.
- The prefix `[/api/arena]` makes it easy to search logs for errors from this specific endpoint.

---

### Line 39: Export

```typescript
export default app;
```

- Makes the `app` object available to other files.
- `server.ts` imports this to call `app.listen()`.
- `export default` means this is the one main thing exported from this file.

---

## Data Flow (Complete)

```
Frontend sends: POST http://localhost:3000/api/arena
Body: { "question": "What is machine learning?" }
         │
         ▼
CORS middleware checks origin → "http://localhost:5173" is whitelisted ✓
         │
         ▼
express.json() parses body → req.body = { question: "What is machine learning?" }
         │
         ▼
POST /api/arena handler executes
         │
         ▼
Destructure: const { question } = req.body
         │
         ▼
Validate: question exists? ✓ Is string? ✓ Non-empty? ✓
         │
         ▼
await runGraph("What is machine learning?")
         │   (takes several seconds)
         ▼
AI Pipeline runs (graph.ai.ts):
  → Mistral + Cohere answer simultaneously
  → Gemini judges both answers
         │
         ▼
result = { problem, solution_1, solution_2, judge: { scores, reasoning } }
         │
         ▼
res.json(result) → Sends JSON back to frontend
         │
         ▼
Frontend receives and displays the results
```

---

## Interview Questions

### Basic
- **Q: What does `app.use()` do in Express?**
  - A: Registers middleware that runs on all incoming requests before route handlers. Middleware functions can read/modify requests and responses, or pass control to the next function.

- **Q: What is a health check endpoint?**
  - A: A simple endpoint (usually `GET /`) that quickly confirms the server is alive. Used by monitoring tools and load balancers. If it doesn't respond, infrastructure knows the server needs attention.

### Intermediate
- **Q: What is CORS and why is it needed?**
  - A: CORS (Cross-Origin Resource Sharing) is a browser security policy. Browsers block requests from one origin (e.g., `localhost:5173`) to a different origin (e.g., `localhost:3000`) by default. The `cors` middleware adds response headers that explicitly tell the browser: "This server allows requests from these origins."

- **Q: Why is the handler function marked `async`?**
  - A: Because it calls `runGraph()` which is asynchronous (it makes network calls to AI APIs). Without `async`/`await`, the code would proceed immediately without waiting for the AI response, and `result` would be a pending Promise, not actual data.

- **Q: Why is there a `return` after sending the 400 error response?**
  - A: To stop execution. Without `return`, the function continues into the `try` block and would try to send a second response, causing an "Cannot set headers after they are sent" error in Express.

### Advanced
- **Q: Why use `err: unknown` instead of `err: any` in the catch block?**
  - A: `any` disables TypeScript's type checking — you could accidentally call `.message` on something that isn't an Error. `unknown` is safer — TypeScript forces you to check the type before using it. In JavaScript, you can `throw` any value (not just Error objects), so this defensive pattern is correct.

- **Q: What are the security implications of sending all error messages to the client?**
  - A: Detailed error messages can expose internal implementation details (API keys, file paths, database schemas) to attackers. Better practice: log full errors server-side, send generic messages client-side. In this code, `err.message` is sent — in production, more care should be taken.

- **Q: Why does the CORS middleware include ports 5174 and 5175 in addition to 5173?**
  - A: Vite (the frontend dev server) defaults to port 5173, but if that port is occupied, it tries 5174, then 5175. Including all three prevents CORS errors when the frontend happens to start on an alternate port.

---

## Design Decisions

**Why POST for `/api/arena`?**
- The request body contains a `question` (potentially long text). GET requests have URL length limits and shouldn't have bodies. POST is correct for submitting data to be processed.

**Why `/api/arena` path?**
- The `/api` prefix is a RESTful convention — it distinguishes API endpoints from server-rendered pages or static files.
- `/arena` describes the feature (the AI arena comparison).

**Why no request body validation library like Zod?**
- A small inline validation is used instead. This works for a simple API with one field, but would become messy with more complex request bodies.

---

## Security Notes

- ⚠️ **Input validation is minimal** — Only checks that `question` is a non-empty string. No length limit, no profanity filter, no content moderation. A very long question could cause timeouts or large AI API costs.
- ⚠️ **Error messages expose internals** — `err.message` could contain sensitive information from AI APIs (e.g., rate limit details, key format errors).
- ⚠️ **No rate limiting** — Anyone can spam `POST /api/arena` thousands of times, consuming all your AI API quota.
- ✅ **CORS restricts origins** — Only whitelisted localhost origins are allowed (good for development).
- ✅ **Input validation** — Empty/missing/non-string questions are rejected with 400.
- ✅ **Error containment** — All errors are caught and returned as structured JSON (server doesn't crash).

---

## Performance Notes

- The `/api/arena` endpoint is inherently slow because it calls 3 external AI APIs.
- Response time could be 5–30 seconds depending on AI provider response times.
- `Promise.all()` in `graph.ai.ts` helps by calling Mistral and Cohere simultaneously, but the judge (Gemini) still waits for both.
- There's no **timeout** — if an AI API hangs, the request hangs forever. A timeout mechanism would be a valuable improvement.
- There's no **caching** — identical questions always hit the AI APIs. Caching responses for repeated questions would save costs and improve speed.

---

## Best Practices Used

✅ **Separation of validation and business logic** — Validation guard at the top, logic in try/catch  
✅ **`async`/`await` with proper error catching** — No unhandled promise rejections  
✅ **Typed error handling** — `err: unknown` with `instanceof Error` check  
✅ **Structured JSON error responses** — Consistent error format  
✅ **`return` after sending error responses** — Prevents double-response bugs  
✅ **Health check endpoint** — Standard operational practice  
✅ **Prefix-tagged console.error logs** — Easier log searching

---

## Improvements

### Easy
- Add a max length check for `question`: `question.trim().length > 2000` → reject with 400.

### Medium
- Use Zod to validate request bodies instead of manual checks.
- Implement rate limiting using `express-rate-limit`.

### Advanced
- Add request timeout (e.g., 60 seconds) — if AI pipeline exceeds it, cancel and return 504 Gateway Timeout.
- Add response caching (Redis or in-memory) for repeated identical questions.
- Add API authentication (API key or JWT) to protect the endpoint from public abuse.

---

## Key Takeaways

- `app.ts` is the heart of the backend — it wires everything together.
- Middleware (CORS, JSON parser) runs before every route handler.
- The `/api/arena` route validates input, calls the AI pipeline, and handles all errors.
- `async`/`await` is essential because AI calls take time.
- Good error handling returns meaningful status codes (400 for bad input, 500 for server errors).

---

## Revision Notes (1 minute)

```
app.ts = Express app setup

1. CORS middleware → only allow localhost:5173/5174/5175
2. JSON parser → parse req.body from raw text to object
3. GET / → health check → "{ status: ok }"
4. POST /api/arena:
   - Extract question from req.body
   - Validate: exists? string? non-empty?
   - If invalid → 400 Bad Request
   - Call runGraph(question) → AI pipeline
   - Return result as JSON
   - If error → 500 Internal Server Error

export default app → server.ts calls app.listen(3000)
```

---

## Memory Tricks

- **CORS** = "Cross-Origin Red-light System." By default it's RED (blocked). Adding the cors middleware turns it GREEN for whitelisted origins.
- **Middleware** = "Assembly line workers." Each request passes through every worker before it reaches the end (route handler). Each worker does their specific job.
- **`return` after `res.status(400).json()`** = "Once you've answered the customer, turn around and leave. Don't try to answer again."

---

## Interview Explanation

> "`app.ts` is where our Express application is configured. We do three things here. First, middleware setup — we configure CORS to allow requests from our frontend (running on Vite's ports 5173/5174/5175), and we add the JSON body parser so `req.body` is available as a JavaScript object. Second, we define a health check at `GET /` that quickly confirms the server is alive — useful for monitoring. Third, our main endpoint is `POST /api/arena`. It validates that the request body has a non-empty `question` string — returning a 400 if not — then calls `runGraph()`, our LangGraph AI pipeline, with `await` since it's asynchronous. On success, we return the full result as JSON. On any error, we catch it, log it server-side, and return a 500 with the error message. The whole handler is wrapped in try/catch to prevent unhandled promise rejections from crashing the server."
