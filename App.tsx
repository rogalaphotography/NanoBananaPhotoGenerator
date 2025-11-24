import React, { useState } from 'react';
import { Header } from './components/Header';
import { GeneratorForm } from './components/GeneratorForm';
import { ImageDisplay } from './components/ImageDisplay';
import { generateImage } from './services/geminiService';
import { GeneratedImage, GenerationConfig } from './types';

function App() {
  const [loading, setLoading] = useState(false);
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (config: GenerationConfig) => {
    setLoading(true);
    setError(null);
    try {
      // Pass the reference image if available
      const base64Url = await generateImage(
        config.prompt, 
        config.style, 
        config.aspectRatio,
        config.referenceImage
      );
      
      setCurrentImage({
        url: base64Url,
        prompt: config.prompt,
        style: config.style,
        ratio: config.aspectRatio,
        timestamp: Date.now()
      });
    } catch (err: any) {
      console.error("Failed to generate image", err);
      setError(err.message || "Something went wrong while generating the image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[url('https://images.unsplash.com/photo-1535478044878-3ed83d5456ef?q=80&w=2969&auto=format&fit=crop')] bg-cover bg-fixed bg-center">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-0"></div>
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          
          {error && (
            <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-red-500 flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008h-.008v-.008z" />
              </svg>
              <div>
                <h3 className="font-semibold text-red-500">Generation Failed</h3>
                <p className="text-red-400/80 text-sm mt-1">{error}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Input Form */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">Create Art</h2>
                <p className="text-slate-400">Transform your ideas into stunning visuals using the power of Gemini NanoBanana.</p>
              </div>
              <GeneratorForm isLoading={loading} onSubmit={handleGenerate} />
              
              <div className="mt-8 p-4 rounded-xl bg-slate-900/40 border border-slate-700/30">
                <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">Tips for better results</h4>
                <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
                  <li>Be descriptive with lighting and mood.</li>
                  <li>Mention specific colors or environments.</li>
                  <li>Try combining contrasting styles.</li>
                  <li>Upload a sketch to guide the structure.</li>
                </ul>
              </div>
            </div>

            {/* Right Column: Display Area */}
            <div className="lg:col-span-8 w-full">
              <ImageDisplay imageData={currentImage} isLoading={loading} />
            </div>
          </div>
        </main>
        
        <footer className="w-full py-6 text-center text-slate-600 text-sm relative z-10 border-t border-slate-800/50">
          <p>© {new Date().getFullYear()} NanoBanana Studio. Powered by Google Gemini API.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;