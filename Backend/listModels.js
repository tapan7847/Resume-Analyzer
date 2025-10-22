// listModels.js
import dotenv from "dotenv";
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

async function listModels() {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    console.log("✅ Available Gemini models:");
    data.models?.forEach((model) => console.log("-", model.name));
  } catch (err) {
    console.error("❌ Error listing models:", err.message);
  }
}

listModels();
