import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Server-side Gemini Market Intelligence Endpoint
app.post("/api/market-ai", async (req, res) => {
  try {
    const { prompt, symbol, category, contextData } = req.body;
    
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ 
        error: "GEMINI_API_KEY environment variable is not configured." 
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const systemInstruction = `You are an elite financial analyst & market intelligence expert on TradingView Market Intelligence platform.
Provide sharp, data-driven, objective, and insightful analysis for financial assets, indices, stocks, crypto, forex, or economic trends.
Format responses in clean Markdown with key metrics highlighted, clear bullet points, risk factors, technical levels (support/resistance if applicable), and actionable summary.
Do not provide explicit financial advice disclaimer, but keep tone institutional, precise, and concise.`;

    const userQuery = `Asset / Topic: ${symbol || 'Market Overview'} (${category || 'General'})
${contextData ? `Recent Price / Data: ${JSON.stringify(contextData)}` : ''}
User Query / Request: ${prompt || 'Provide a comprehensive market analysis, key drivers, technical outlook, and potential risk factors.'}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({
      text: response.text,
      symbol: symbol || 'GENERAL',
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    res.status(500).json({ 
      error: "Failed to generate market intelligence", 
      details: error?.message || "Unknown error" 
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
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

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Market Intelligence Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
