import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";
import path from "path";

// Extract key manually from .env
const envPath = path.resolve(".env");
let key = "";
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf-8");
  const match = envContent.match(/VITE_GEMINI_API_KEY=(.*)/);
  if (match && match[1]) {
    key = match[1].trim();
  }
}

if (!key || key.includes("your_api")) {
  console.log("No valid key found in .env: " + key);
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(key);

async function run() {
  console.log("Fetching accessible models for API Key: " + key.substring(0, 10) + "...");
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
    const data = await res.json();
    if (data.models) {
      console.log("AVAILABLE MODELS:");
      data.models.forEach(m => console.log("- " + m.name));
    } else {
      console.log("RESPONSE DATA:", data);
    }
  } catch (e) {
    console.error("FETCH ERROR:", e);
  }
}

run();
