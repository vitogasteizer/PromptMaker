
import React, { useState, useCallback } from 'react';
import { generateEnhancedPrompt } from './services/geminiService';
import { LoadingSpinner } from './components/LoadingSpinner';
import { CopyButton } from './components/CopyButton';
import { GithubIcon } from './components/GithubIcon';
import { SparkleIcon } from './components/SparkleIcon';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<string>('');
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!userInput.trim()) {
      setError('Please enter an idea first.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedPrompt('');

    try {
      const prompt = await generateEnhancedPrompt(userInput);
      setGeneratedPrompt(prompt);
    } catch (e) {
      setError('Failed to generate prompt. Please check your API key and try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [userInput]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-4 sm:p-6 lg:p-8 text-slate-800 font-sans">
      <main className="w-full max-w-3xl mx-auto flex flex-col items-center flex-grow">
        <header className="text-center mb-8 mt-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">Prompt Maker AI</h1>
          <p className="mt-3 text-slate-600 max-w-xl">Turn your simple ideas into powerful, detailed prompts for any generative AI.</p>
        </header>

        <div className="w-full bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
          <div className="flex flex-col space-y-4">
            <label htmlFor="userInput" className="text-lg font-semibold text-slate-700">Enter your simple idea or sentence:</label>
            <textarea
              id="userInput"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="e.g., a logo for a coffee shop"
              className="w-full h-32 p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow duration-200 resize-none"
              disabled={isLoading}
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full flex items-center justify-center bg-indigo-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner />
                  Generating...
                </>
              ) : (
                <>
                  <SparkleIcon className="w-5 h-5 mr-2" />
                  Generate Enhanced Prompt
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-6 w-full p-4 bg-red-100 border border-red-300 text-red-800 rounded-xl text-center">
            {error}
          </div>
        )}

        <div className="w-full mt-6">
          {isLoading && (
            <div className="w-full bg-white p-6 rounded-2xl shadow-lg border border-slate-200 animate-pulse">
                <div className="h-4 bg-slate-200 rounded w-1/3 mb-4"></div>
                <div className="space-y-3">
                    <div className="h-3 bg-slate-200 rounded"></div>
                    <div className="h-3 bg-slate-200 rounded w-5/6"></div>
                    <div className="h-3 bg-slate-200 rounded"></div>
                    <div className="h-3 bg-slate-200 rounded w-4/6"></div>
                </div>
            </div>
          )}
          {generatedPrompt && !isLoading && (
            <div className="w-full bg-white p-6 rounded-2xl shadow-lg border border-slate-200 relative">
              <div className="absolute top-4 right-4">
                <CopyButton textToCopy={generatedPrompt} />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Your Enhanced Prompt:</h2>
              <p className="text-slate-700 whitespace-pre-wrap leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-200">{generatedPrompt}</p>
            </div>
          )}
        </div>
      </main>

      <footer className="w-full text-center p-4 mt-8">
        <a href="https://github.com/google/genai-api-web-apps" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-slate-500 hover:text-indigo-600 transition-colors">
          <GithubIcon className="w-5 h-5 mr-2" />
          <span>Built with Gemini</span>
        </a>
      </footer>
    </div>
  );
};

export default App;
