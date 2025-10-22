// controllers/resumeController.js
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();
import Analysis from "../models/analysisModel.js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Analyze uploaded resume
export const analyzeResume = async (req, res) => {
  const file = req.file;
  const jobDescription = req.body.jobDescription || "";
  const email = req.body.email || "";

  if (!file) {
    return res.status(400).json({ error: "Resume PDF file is required" });
  }

  const filePath = file.path;

  try {
    // 🧠 Parse PDF
    const dataBuffer = fs.readFileSync(filePath);
    const parsed = await pdfParse(dataBuffer);
    const resumeText = parsed.text
      ? parsed.text.replace(/\s+/g, " ").trim().slice(0, 6000)
      : "";

    const systemPrompt = `You are an expert HR assistant. Return strictly valid JSON (no extra text) with keys:
- match_percentage (integer 0–100)
- missing_keywords (array of strings)
- suggestions (string).`;

    const userPrompt = `Compare this resume and job description and return the JSON described.

Resume:
${resumeText}

Job Description:
${jobDescription || "N/A"}`;

    // 🧩 Gemini API call with safe fallback
    let result = {
      match_percentage: 0,
      missing_keywords: [],
      suggestions: "Gemini API failed, using mock response."
    };

    try {
      const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });
      const response = await model.generateContent(`${systemPrompt}\n\n${userPrompt}`);

      // Safe parsing
      const rawText = response?.response?.text?.() || "";
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);

      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        console.warn("Gemini response invalid JSON, using mock");
        result = {
          match_percentage: 72,
          missing_keywords: ["Teamwork", "Node.js", "System Design"],
          suggestions:
            "Gemini response invalid — mock analysis used.",
        };
      }
    } catch (apiError) {
      console.warn("Gemini API error, using mock:", apiError.message);
      result = {
        match_percentage: 72,
        missing_keywords: ["Teamwork", "Node.js", "System Design"],
        suggestions:
          "Gemini API error or quota exceeded — mock analysis used.",
      };
    }

    // 💾 Save to DB if configured
    if (process.env.MONGO_URI && Analysis) {
      try {
        await Analysis.create({ email, resumeText, jobDescription, result });
      } catch (err) {
        console.warn("⚠️ Could not save analysis:", err.message);
      }
    }

    // 🧹 Clean up file
    fs.unlinkSync(filePath);

    // ✅ Send result to frontend immediately
    return res.json({ success: true, result });
  } catch (err) {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    console.error("❌ analyzeResume error:", err);
    return res.status(500).json({
      error: "Analysis failed",
      detail: err.message,
    });
  }
};

// Return last saved analysis (optional)
export const getLastAnalysis = async (req, res) => {
  try {
    if (!Analysis) {
      return res.status(404).json({ error: "No database connection" });
    }

    const lastAnalysis = await Analysis.findOne().sort({ createdAt: -1 }); // latest first
    if (!lastAnalysis) return res.status(404).json({ error: "No analysis found" });

    return res.json(lastAnalysis);
  } catch (err) {
    console.error("❌ getLastAnalysis error:", err);
    return res.status(500).json({ error: "Failed to fetch analysis" });
  }
};
