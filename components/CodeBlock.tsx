
import React from 'react';

interface CodeBlockProps {
  code: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code }) => {
  return (
    <div className="bg-black/50 rounded-lg overflow-hidden relative">
        <pre className="language-tsx p-4 text-sm overflow-x-auto text-gray-300 font-mono">
          <code className="language-tsx">{code}</code>
        </pre>
        <button 
          onClick={() => navigator.clipboard.writeText(code)}
          className="absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 text-gray-300 text-xs font-bold py-1 px-2 rounded-md transition-colors"
        >
          Copy
        </button>
    </div>
  );
};
