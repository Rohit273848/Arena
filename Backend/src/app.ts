import express from "express";
import cors from "cors";
import config from "./config/config.js";
import runGraph from "./ai/graph.ai.js";

const app = express();

// Refactored CORS configuration supporting dynamic allowed origins and missing origin headers
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl, Postman, server-to-server)
      if (!origin || config.CLIENT_URLS.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`Origin '${origin}' not allowed by CORS`));
      }
    },
    methods: ["GET", "POST", "OPTIONS"],
    credentials: true,
  })
);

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