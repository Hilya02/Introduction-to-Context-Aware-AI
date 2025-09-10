
import { ThinkingMode } from '../types';

export const generateComponentCode = (prompt: string, mode: ThinkingMode): string => {
  const thinkingConfigCode = mode === ThinkingMode.LOW_LATENCY 
    ? `
      // For low-latency, disable thinking to get a faster response.
      config.thinkingConfig = { thinkingBudget: 0 };`
    : `
      // For high-quality, omit thinkingConfig to use the default (enabled).`;

  const code = `
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const StoryGenerator: React.FC = () => {
  const [story, setStory] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const model = 'gemini-2.5-flash';
        const systemInstruction = "You are a master storyteller...";
        
        const config: { systemInstruction: string, thinkingConfig?: { thinkingBudget: number } } = {
            systemInstruction,
        };

        ${thinkingConfigCode}

        const response = await ai.models.generateContent({
            model,
            contents: "${prompt.replace(/"/g, '\\"')}",
            config,
        });

        setStory(response.text);
      } catch (err) {
        setStory('Failed to generate story.');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchStory();
  }, []);

  if (isLoading) return <p>Generating story...</p>;
  
  return (
    <div>
      <h2>Story about: ${prompt.replace(/"/g, '\\"')}</h2>
      <p>{story}</p>
    </div>
  );
};

export default StoryGenerator;
  `;
  return code.trim();
};
