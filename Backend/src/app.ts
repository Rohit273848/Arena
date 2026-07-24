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