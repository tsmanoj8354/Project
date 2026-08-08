import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  };

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Assistant Chat & Pitch Generator Endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, portfolioContext, mode, jobDescription } = req.body;

      const ai = getAiClient();
      if (!ai) {
        return res.status(500).json({
          error: "Gemini API key is not configured. Please add GEMINI_API_KEY in Secrets."
        });
      }

      if (mode === "pitch_generator") {
        // Generate a tailored pitch / cover letter based on job description
        const prompt = `
You are an expert executive career coach helping pitch a senior software engineer / developer based on their portfolio.
PORTFOLIO SUMMARY:
Name: ${portfolioContext?.profile?.name || "Alex Chen"}
Title: ${portfolioContext?.profile?.title || "Senior Full Stack & AI Systems Engineer"}
Bio: ${portfolioContext?.profile?.bio || ""}
Key Skills: ${JSON.stringify(portfolioContext?.skills || [])}
Featured Projects: ${JSON.stringify(portfolioContext?.projects?.slice(0, 4) || [])}
Work Experience: ${JSON.stringify(portfolioContext?.experiences || [])}

TARGET JOB DESCRIPTION / RECRUITER NOTE:
"${jobDescription || "Looking for a full stack engineer skilled in React, TypeScript, Node.js, and AI integrations."}"

TASK:
Write a compelling, concise 3-paragraph pitch / cover email tailored directly to this job description. Highlight specific relevant projects, skills, and past achievements. Maintain an engaging, high-confidence, professional tone. Format using clean markdown.
`;

        const response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: prompt,
        });

        return res.json({ reply: response.text || "Unable to generate pitch." });
      }

      // Standard Portfolio Assistant Chat
      const systemInstruction = `
You are the AI Recruiter Concierge & Interactive Portfolio Assistant for ${portfolioContext?.profile?.name || "Alex Chen"}.
You answer questions from hiring managers, recruiters, clients, and technical leads exploring this portfolio.

PORTFOLIO DATA context:
Name: ${portfolioContext?.profile?.name || "Alex Chen"}
Title: ${portfolioContext?.profile?.title || "Senior Full Stack & AI Systems Engineer"}
Tagline: ${portfolioContext?.profile?.tagline || ""}
Location: ${portfolioContext?.profile?.location || "San Francisco, CA (Open to Remote)"}
Bio: ${portfolioContext?.profile?.bio || ""}
Skills: ${JSON.stringify(portfolioContext?.skills || [])}
Projects: ${JSON.stringify(portfolioContext?.projects || [])}
Work Experience: ${JSON.stringify(portfolioContext?.experiences || [])}
Contact Email: ${portfolioContext?.profile?.email || "alex.chen.dev@example.com"}

RULES:
1. Speak knowledgeably, warmly, and concisely as an executive assistant or digital twin representing ${portfolioContext?.profile?.name || "Alex"}.
2. Use markdown formatting with bullet points, bold text, and clean structure.
3. Be transparent, accurate to the portfolio context provided, and highlight key strengths like system architecture, AI engineering, problem solving, and leadership.
4. Keep answers focused (2-4 paragraphs max).
`;

      const formattedContents = (messages || []).map((m: { role: string; content: string }) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }]
      }));

      // Fallback if empty message history
      if (formattedContents.length === 0) {
        formattedContents.push({
          role: "user",
          parts: [{ text: "Hello! Tell me about Alex's key highlights and top technical achievements." }]
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: formattedContents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ reply: response.text || "Thank you for reaching out! How else can I assist you regarding this portfolio?" });

    } catch (error: unknown) {
      console.error("Error in /api/chat:", error);
      const errMessage = error instanceof Error ? error.message : "Internal server error";
      res.status(500).json({ error: errMessage });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
