import React, { useState } from 'react';
import { GenerateAdParams, CreativeBrief } from './types';
import { generateCreativeBrief } from './services/geminiService';
import { InputForm } from './components/InputForm';
import { CreativeBriefDisplay } from './components/CreativeBriefDisplay';
import { Sparkles, Command } from 'lucide-react';

const App: React.FC = () => {
  const [brief, setBrief] = useState<CreativeBrief | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (params: GenerateAdParams) => {
    setIsLoading(true);
    setError(null);
    setBrief(null);

    try {
      const result = await generateCreativeBrief(params);
      setBrief(result);
    } catch (err) {
      console.error(err);
      setError("Failed to generate campaign. Please check your API Key or try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setBrief(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-agency-black text-agency-accent font-sans selection:bg-agency-gold selection:text-black">

      {/* Navigation Bar */}
      <nav className="border-b border-agency-gray bg-agency-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <div className="bg-gradient-to-br from-agency-gold to-yellow-700 p-1.5 rounded">
              <Command className="w-5 h-5 text-black" />
            </div>
            <span className="font-serif font-bold text-xl text-white tracking-tight">AdDirector <span className="text-agency-gold">AI</span></span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-gray-400">
            <span className="hidden sm:block">AI-POWERED CREATIVE AGENCY</span>
            <div className="h-4 w-px bg-gray-700 hidden sm:block"></div>
            <a href="#" className="hover:text-agency-gold transition-colors">Documentation</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-900/20 border border-red-800 rounded-lg flex items-center gap-3 text-red-400 max-w-2xl mx-auto">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            {error}
          </div>
        )}

        {/* Dynamic View Switching */}
        {!brief ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in-up">
            <div className="text-center mb-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-agency-dark border border-agency-gray text-agency-gold text-xs font-bold tracking-widest uppercase mb-6">
                <Sparkles className="w-3 h-3" />
                Strategic AI Reasoning
              </div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                Turn Products into <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-agency-gold to-white">Masterpieces</span>
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed">
                Upload your product details. Our AI Creative Director will analyze your brand,
                identify emotional triggers, and script a high-conversion video ad in seconds.
              </p>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                <strong className="text-gray-300">AdDirector AI</strong> uses <strong className="text-gray-300">Gemini 3 Pro’s multimodal reasoning</strong>
                 to analyze product descriptions and images, then acts as a creative director
                to design high-performing video advertisements.
              </p>

            </div>

            <InputForm onSubmit={handleGenerate} isLoading={isLoading} />
          </div>
        ) : (
          <div>
            <div className="flex justify-end mb-6">
              <button
                onClick={handleReset}
                className="text-sm text-gray-400 hover:text-white flex items-center gap-2 transition-colors"
              >
                ← CREATE NEW CAMPAIGN
              </button>
            </div>
            <CreativeBriefDisplay data={brief} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-agency-gray bg-agency-black py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} AdDirector AI. Powered by Google Gemini.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
