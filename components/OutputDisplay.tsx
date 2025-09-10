
import React from 'react';
import { CodeBlock } from './CodeBlock';
import { StoryCard } from './StoryCard';

interface OutputDisplayProps {
  code: string;
  story: string;
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse space-y-6">
      <div className="space-y-3">
        <div className="h-6 bg-gray-700 rounded-md w-1/3"></div>
        <div className="h-40 bg-gray-700 rounded-lg"></div>
      </div>
      <div className="space-y-3">
        <div className="h-6 bg-gray-700 rounded-md w-1/3"></div>
        <div className="h-24 bg-gray-700 rounded-lg"></div>
      </div>
    </div>
);

const Placeholder: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 p-8 bg-gray-800/50 border-2 border-dashed border-gray-700 rounded-xl">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
        <h3 className="text-xl font-semibold text-gray-400">Output will appear here</h3>
        <p>Configure your prompt and click "Generate" to see the results.</p>
    </div>
);

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ code, story, isLoading, error }) => {
  const hasOutput = code && story;

  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl p-6 border border-gray-700 overflow-y-auto h-full">
      {isLoading ? (
        <LoadingSkeleton />
      ) : !hasOutput && !error ? (
        <Placeholder />
      ) : (
        <div className="space-y-8">
          {error && (
             <div className="bg-red-900/50 border border-red-500 text-red-300 p-4 rounded-lg">
                <h3 className="font-bold">An Error Occurred</h3>
                <p>{error}</p>
             </div>
          )}
          
          <div>
            <h2 className="text-xl font-bold text-white mb-3">Generated Component Code</h2>
            <CodeBlock code={code} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-3">Rendered Output</h2>
            <StoryCard story={story} />
          </div>
        </div>
      )}
    </div>
  );
};
