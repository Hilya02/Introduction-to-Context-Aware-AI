
import React, { useState, useCallback } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { OutputDisplay } from './components/OutputDisplay';
import { ThinkingMode } from './types';
import { generateStory } from './services/geminiService';
import { generateComponentCode } from './services/codeGenerator';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('A brave knight confronting a friendly dragon.');
  const [thinkingMode, setThinkingMode] = useState<ThinkingMode>(ThinkingMode.HIGH_QUALITY);
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [generatedStory, setGeneratedStory] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt) {
      setError('Please enter a story prompt.');
      return;
    }
    
    // Ensure API key is present before proceeding
    if (!process.env.API_KEY) {
      setError('Gemini API key is not configured. Please set the API_KEY environment variable.');
      setIsLoading(false);
      setGeneratedCode('');
      setGeneratedStory('API key is missing. Cannot generate story.');
      return;
    }


    setIsLoading(true);
    setError(null);
    setGeneratedCode('');
    setGeneratedStory('');

    try {
      // 1. Generate the component code string for display
      const code = generateComponentCode(prompt, thinkingMode);
      setGeneratedCode(code);

      // 2. Actually call the Gemini API to get the story
      const story = await generateStory(prompt, thinkingMode);
      setGeneratedStory(story);

    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate story: ${errorMessage}`);
      setGeneratedStory(`Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, thinkingMode]);

  return (
    <div className="min-h-screen bg-gray-900 font-sans text-gray-200 flex flex-col">
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 shadow-lg">
        <h1 className="text-2xl font-bold text-center text-cyan-400">
          Context-Aware AI Code Generation Demo
        </h1>
        <p className="text-center text-gray-400 mt-1 max-w-3xl mx-auto">
          This demo simulates an AI using live documentation from "Context7" to generate code for the latest Gemini API features.
        </p>
      </header>

      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ControlPanel
          prompt={prompt}
          setPrompt={setPrompt}
          thinkingMode={thinkingMode}
          setThinkingMode={setThinkingMode}
          onGenerate={handleGenerate}
          isLoading={isLoading}
        />
        <OutputDisplay
          code={generatedCode}
          story={generatedStory}
          isLoading={isLoading}
          error={error}
        />
      </main>
    </div>
  );
};

export default App;
