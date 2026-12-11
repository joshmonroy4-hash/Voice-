import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";

const app = express();
app.use(helmet());
app.use(express.json({ limit: "20kb" }));
app.use(cors({ origin(origin, cb) {
  if (!origin || !process.env.FRONTEND_ORIGIN || origin === process.env.FRONTEND_ORIGIN) return cb(null, true);
  return cb(new Error("Origin not allowed"));
}}));
app.use("/api/", rateLimit({ windowMs: 60000, limit: 20, standardHeaders: "draft-7", legacyHeaders: false }));
app.get("/api/health", (_req, res) => res.json({ ok: true, service: "Nova 2.0" }));

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "AI server is not configured." });
    const messages = req.body?.messages;
    if (!Array.isArray(messages) || messages.length < 1 || messages.length > 12 ||
        messages.some(m => !m || !["user","assistant"].includes(m.role) ||
          typeof m.content !== "string" || m.content.length > 2000)) {
      return res.status(400).json({ error: "Invalid messages. Send up to 12 recent messages." });
    }
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-6.2-astra",
      instructions: "You are Nova, a friendly, helpful, age-appropriate conversational assistant. Explain ideas clearly and patiently. Never claim to control the phone or access private data. Decline unsafe requests briefly.",
      input: messages.map(m => ({ role: m.role, content: m.content })),
      max_output_tokens: 500
    });
    res.json({ reply: result.output_text || "Sorry, I couldn't make an answer." });
  } catch (e) {
    console.error("Nova request failed:", e?.message || "unknown");
    res.status(500).json({ error: "Nova couldn't reach the AI service. Try again later." });
  }
});
app.listen(process.env.PORT || 3000, () => console.log("Nova backend started"));
