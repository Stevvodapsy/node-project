
import React, { useState, useCallback } from 'react';
import { Problem } from './types';
import { PROBLEMS } from './constants';
import { CodeBlock } from './components/CodeBlock';
import { TerminalIcon, PlayIcon } from './components/Icons';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [output, setOutput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isHtmlOutput, setIsHtmlOutput] = useState<boolean>(false);

  const generateRandomPassword = (): string => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const handleRunCode = useCallback(() => {
    setIsLoading(true);
    setOutput('');
    setIsHtmlOutput(false);

    setTimeout(() => {
      let result = '';
      switch (activeTab) {
        case 0:
          result = '$ node hello-world.js\nHELLO WORLD';
          break;
        case 1:
          result = `> node server.js
Server running at http://127.0.0.1:3000/
---
Server Response Simulation:
<h1>Hello Node!!!!</h1>`;
          setIsHtmlOutput(true);
          break;
        case 2:
          result = `> node file-system.js
File "welcome.txt" created successfully.
Data from welcome.txt: Hello Node`;
          break;
        case 3:
          result = `> node password-generator.js
Generated Password: ${generateRandomPassword()}`;
          break;
        case 4:
           result = `> node email-sender.js
Email sent: 250 2.0.0 OK ...
\n[SIMULATION] Email sent to recipient@example.com
\n[WARNING] This is a simulation. No actual email was sent. Never expose credentials on the client-side.`;
          break;
        default:
          result = 'No simulation available for this problem.';
      }
      setOutput(result);
      setIsLoading(false);
    }, 500);
  }, [activeTab]);

  const selectedProblem: Problem = PROBLEMS[activeTab];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-300 font-sans flex flex-col p-4 sm:p-6 lg:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400">Node.js Guided Exercises</h1>
        <p className="text-gray-400 mt-2 max-w-2xl mx-auto">An interactive guide to learn the basics of Node.js right in your browser.</p>
      </header>
      
      <main className="flex-grow flex flex-col max-w-7xl w-full mx-auto">
        <div className="flex border-b border-gray-700 mb-6">
          {PROBLEMS.map((problem, index) => (
            <button
              key={problem.id}
              onClick={() => {
                setActiveTab(index);
                setOutput('');
                setIsHtmlOutput(false);
              }}
              className={`py-3 px-4 sm:px-6 text-sm sm:text-base font-medium transition-colors duration-200 focus:outline-none ${
                activeTab === index
                  ? 'border-b-2 border-cyan-400 text-cyan-300'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
              }`}
            >
              Problem {problem.id}
            </button>
          ))}
        </div>

        <div className="bg-gray-800/50 rounded-lg shadow-2xl shadow-black/20 p-6 flex-grow flex flex-col">
          <div className="flex-grow">
            <h2 className="text-2xl font-semibold text-white mb-2">{selectedProblem.title}</h2>
            <p className="text-gray-400 mb-6">{selectedProblem.description}</p>
            
            <CodeBlock fileName={selectedProblem.fileName} code={selectedProblem.code} />
            
            <div className="mt-6 flex flex-col md:flex-row md:items-start gap-4">
              <button
                onClick={handleRunCode}
                disabled={isLoading}
                className="w-full md:w-auto flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-800 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-2 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Executing...
                  </>
                ) : (
                  <>
                    <PlayIcon />
                    {selectedProblem.runButtonText || 'Run Code'}
                  </>
                )}
              </button>
              
              <div className="flex-grow w-full">
                <div className="flex items-center gap-2 mb-2">
                  <TerminalIcon />
                  <h3 className="text-lg font-semibold text-white">Output</h3>
                </div>
                <div className="bg-black/50 rounded-lg p-4 min-h-[120px] font-mono text-sm text-gray-300 whitespace-pre-wrap overflow-x-auto">
                  {isHtmlOutput && output ? (
                     <div className="prose prose-invert" dangerouslySetInnerHTML={{ __html: output.split('---')[1] || '' }}></div>
                  ) : (
                    <span>{output || 'Click "Run Code" to see the simulated output.'}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <footer className="text-center text-gray-500 text-sm mt-8">
        <p>Built for educational purposes. All Node.js code is simulated in the browser.</p>
      </footer>
    </div>
  );
};

export default App;
