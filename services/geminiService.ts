
import { GoogleGenAI } from "@google/genai";
import { ThinkingMode } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateStory = async (prompt: string, mode: ThinkingMode): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = "You are a master storyteller. Write a captivating, short story based on the user's prompt. Keep it under 200 words.";

    const config: { systemInstruction: string, thinkingConfig?: { thinkingBudget: number } } = {
        systemInstruction,
    };

    if (mode === ThinkingMode.LOW_LATENCY) {
      // This config is based on the "injected context"
      config.thinkingConfig = { thinkingBudget: 0 };
    }
    
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: config,
    });
    
    return response.text;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        if (error.message.includes('API key not valid')) {
            throw new Error('The provided Gemini API key is not valid. Please check your environment variables.');
        }
    }
    throw new Error('Failed to generate content from Gemini API.');
  }
};
