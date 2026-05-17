import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API route for food substitutions
app.post("/api/substitute", async (req, res) => {
  const { ingredient } = req.body;
  if (!ingredient) {
    return res.status(400).json({ error: "Ingredient is required" });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggerisci 3 alternative sane e simili per l'ingrediente "${ingredient}" in una dieta controllata. Per ogni alternativa, spiega brevemente perché è una buona scelta e mantieni lo stesso scopo culinario. Rispondi in formato JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Nome dell'alternativa" },
              reason: { type: Type.STRING, description: "Motivo del suggerimento" },
              quantity: { type: Type.STRING, description: "Proporzione di scambio indicativa" }
            },
            required: ["name", "reason", "quantity"]
          }
        }
      }
    });

    const substitutions = JSON.parse(response.text || "[]");
    res.json({ substitutions });
  } catch (error) {
    console.error("AI Substitution Error:", error);
    res.status(500).json({ error: "Failed to fetch substitutions" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Prevenzione del listen in ambienti serverless (Vercel)
  if (process.env.NODE_ENV !== "production" || !process.env.VERCEL) {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  }
}

startServer();

export default app;
