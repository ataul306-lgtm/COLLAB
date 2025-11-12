
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this example, we'll log an error.
  console.error("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generatePostIdea = async (): Promise<string> => {
  if (!API_KEY) {
    return "API Key not configured. Please check your environment variables.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Give me a short, creative, and engaging social media post idea. Something that would spark a conversation.',
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating post idea:", error);
    return "Sorry, I couldn't come up with an idea right now. Please try again later.";
  }
};
