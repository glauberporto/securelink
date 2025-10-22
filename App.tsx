
import React, { useState } from 'react';
import { UrlInputForm } from './components/UrlInputForm';
import { LoadingSpinner } from './components/LoadingSpinner';
import { AnalysisResultDisplay } from './components/AnalysisResult';
import { analyzeUrl } from './services/geminiService';
import type { AnalysisResult } from './types';

function App() {
  const [url, setUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!url) return;

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeUrl(url);
      setAnalysisResult(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 font-sans">
      <main className="w-full flex flex-col items-center justify-center flex-1 text-center px-4">
        <div className="bg-cyan-500/10 p-2 rounded-full mb-4">
            <div className="bg-cyan-500/20 p-3 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
          SecureLink <span className="text-cyan-400">Checker</span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-gray-400">
          Leverage the power of Gemini AI to analyze any URL for potential threats.
          Get an instant verdict on whether a link is safe to visit.
        </p>
        
        <div className="w-full mt-10">
          <UrlInputForm url={url} setUrl={setUrl} handleSubmit={handleSubmit} isLoading={isLoading} />
        </div>

        <div className="mt-8 w-full max-w-2xl">
          {isLoading && <LoadingSpinner />}
          {error && <div className="mt-4 p-4 bg-red-900/50 border border-red-500 text-red-300 rounded-lg">{error}</div>}
          {analysisResult && <AnalysisResultDisplay result={analysisResult} />}
        </div>
      </main>

      <footer className="w-full text-center p-4 mt-8">
        <p className="text-gray-600">Powered by Google Gemini</p>
      </footer>
    </div>
  );
}

export default App;
