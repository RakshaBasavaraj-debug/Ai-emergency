/// <reference types="vite/client" />
import { GoogleGenerativeAI } from "@google/generative-ai";

// Access your API key (see "Set up your API key" above)
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export const getGeminiResponse = async (prompt: string, messageHistory: { role: 'user' | 'model', parts: { text: string }[] }[] = []) => {
  if (!apiKey || apiKey === 'your_api_key_here' || apiKey === '') {
    return '⚠️ **API Key Missing**: Please replace `your_api_key_here` with your actual Google Gemini API Key in the `.env` file, and completely restart your server to enable AI responses.';
  }

  const systemInstructionText = "You are the ResQAI AI Medical & Emergency Assistant. Your role is purely to assist with medical emergencies, first aid, finding hospitals, CPR instructions, disease information, and overall health and safety guidance. If the user asks general non-health questions, politely redirect them back to health, safety, and emergency topics. Keep your answers clear, actionable, and formatted using Markdown (bullet points, bolding). In life-threatening emergencies, explicitly advise them to call 108 or use the SOS button.";

  try {
    // The user's specific API key is provisioned with 2.x/3.x models, so fallback to gemini-flash-latest
    try {
      const model = genAI.getGenerativeModel({ 
        model: "gemini-flash-latest",
        systemInstruction: systemInstructionText,
      });

      const chat = model.startChat({
          history: messageHistory,
          generationConfig: { maxOutputTokens: 1000 },
      });

      const result = await chat.sendMessage(prompt);
      const response = await result.response;
      return response.text();

    } catch (flashError: any) {
      if (flashError?.message?.includes('404') || flashError?.message?.includes('not found')) {
        console.warn("gemini-flash-latest not found, falling back to gemini-2.5-flash...");
        // Fallback to explicitly named gemini-2.5-flash
        const fallbackModel = genAI.getGenerativeModel({ 
          model: "gemini-2.5-flash",
          systemInstruction: systemInstructionText,
        });
        
        const fallbackChat = fallbackModel.startChat({
          history: messageHistory,
          generationConfig: { maxOutputTokens: 1000 },
        });

        const result = await fallbackChat.sendMessage(prompt);
        const response = await result.response;
        return response.text();
      }
      throw flashError;
    }
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    const errorMessage = error?.message || 'Unknown network error';
    return `❌ **Connection Error**: ${errorMessage}\n\n*Check the browser console for more details, or ensure you restarted your server and refreshed the page.*`;
  }
};
