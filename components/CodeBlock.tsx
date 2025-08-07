
import React from 'react';

interface CodeBlockProps {
  fileName: string;
  code: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ fileName, code }) => {
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg">
      <div className="flex items-center justify-between bg-gray-700/50 px-4 py-2 text-xs">
        <span className="text-gray-400">{fileName}</span>
        <button 
          onClick={() => navigator.clipboard.writeText(code)}
          className="bg-gray-600 hover:bg-gray-500 text-gray-300 px-2 py-1 rounded transition-colors"
        >
          Copy
        </button>
      </div>
      <pre className="p-4 text-sm whitespace-pre-wrap overflow-x-auto">
        <code className="font-mono text-cyan-300">{code}</code>
      </pre>
    </div>
  );
};
