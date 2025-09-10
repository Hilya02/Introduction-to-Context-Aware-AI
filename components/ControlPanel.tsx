
import React from 'react';
import { ThinkingMode } from '../types';
import { SparklesIcon, InfoIcon } from './icons';

interface ControlPanelProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  thinkingMode: ThinkingMode;
  setThinkingMode: (mode: ThinkingMode) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const ContextDocumentation: React.FC = () => (
  <div className="bg-gray-800/50 rounded-lg p-4 border border-cyan-500/30 mt-4">
    <h3 className="text-lg font-semibold text-cyan-400 flex items-center mb-2">
      <InfoIcon className="w-5 h-5 mr-2" />
      Live Context from Context7
    </h3>
    <div className="text-gray-400 text-sm space-y-2 font-mono bg-black/20 p-3 rounded-md">
      <p className="font-bold text-white">> DOC: @google/genai &gt; gemini-2.5-flash</p>
      <p><span className="text-yellow-400">thinkingConfig</span>: An optional configuration for the 'gemini-2.5-flash' model.</p>
      <p className="pl-4"><span className="text-yellow-400">thinkingBudget</span>: Controls resource allocation for model "thinking".</p>
      <ul className="list-disc pl-8 text-gray-500">
        <li>To <span className="text-green-400">prioritize quality</span>, omit this config (default).</li>
        <li>To <span className="text-green-400">prioritize low latency</span>, set \`thinkingBudget: 0\`.</li>
      </ul>
      <p className="text-xs text-gray-600 mt-2">This context helps the AI generate optimal code for your specific use case.</p>
    </div>
  </div>
);

export const ControlPanel: React.FC<ControlPanelProps> = ({
  prompt,
  setPrompt,
  thinkingMode,
  setThinkingMode,
  onGenerate,
  isLoading,
}) => {
  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl p-6 flex flex-col space-y-6 border border-gray-700 h-full">
      <div>
        <h2 className="text-xl font-bold text-white mb-2">1. Define Your Goal</h2>
        <label htmlFor="prompt" className="block text-sm font-medium text-gray-400 mb-2">
          Enter a prompt for the story you want to generate.
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A cat who learns to code in React"
          className="w-full h-28 p-3 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-200 text-gray-200 resize-none"
        />
      </div>

      <ContextDocumentation />

      <div>
        <h2 className="text-xl font-bold text-white mb-3">2. Choose Generation Mode</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ModeOption
            mode={ThinkingMode.HIGH_QUALITY}
            title="High Quality"
            description="Default mode. Best for complex stories."
            isSelected={thinkingMode === ThinkingMode.HIGH_QUALITY}
            onSelect={() => setThinkingMode(ThinkingMode.HIGH_QUALITY)}
          />
          <ModeOption
            mode={ThinkingMode.LOW_LATENCY}
            title="Low Latency"
            description="Fastest response. Good for quick interactions."
            isSelected={thinkingMode === ThinkingMode.LOW_LATENCY}
            onSelect={() => setThinkingMode(ThinkingMode.LOW_LATENCY)}
          />
        </div>
      </div>

      <div className="flex-grow flex items-end">
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className="w-full flex items-center justify-center bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-lg"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5 mr-2" />
              Generate Code & Story
            </>
          )}
        </button>
      </div>
    </div>
  );
};

interface ModeOptionProps {
    mode: ThinkingMode;
    title: string;
    description: string;
    isSelected: boolean;
    onSelect: (mode: ThinkingMode) => void;
}

const ModeOption: React.FC<ModeOptionProps> = ({ mode, title, description, isSelected, onSelect }) => (
    <button
        onClick={() => onSelect(mode)}
        className={`p-4 rounded-lg text-left border-2 transition-all duration-200 ${
            isSelected ? 'bg-cyan-900/50 border-cyan-500 scale-105' : 'bg-gray-700/50 border-gray-600 hover:border-gray-500'
        }`}
    >
        <h4 className="font-bold text-white">{title}</h4>
        <p className="text-sm text-gray-400">{description}</p>
    </button>
);
