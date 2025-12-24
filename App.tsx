import React, { useState, useEffect } from 'react';
import { UserInputs, DEFAULT_INPUTS, GenerationResult, AESTHETIC_ENFORCER } from './types';
import { ImageUploader } from './components/ImageUploader';
import { Controls } from './components/Controls';
import { generateFoodImage } from './services/geminiService';
import { constructPrompt } from './services/promptLogic';
import { Aperture, Info, Download, Maximize2, Camera, Key } from 'lucide-react';

export default function App() {
  const [sourceImage, setSourceImage] = useState<File | null>(null);
  const [inputs, setInputs] = useState<UserInputs>(DEFAULT_INPUTS);
  
  // API Key State with Local Storage persistence
  const [apiKey, setApiKey] = useState(() => {
    return localStorage.getItem("gemini_api_key") || "";
  });

  const handleApiKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setApiKey(newValue);
    localStorage.setItem("gemini_api_key", newValue);
  };

  const [result, setResult] = useState<GenerationResult>({
    imageUrl: null,
    loading: false,
    error: null,
    generatedPrompt: null
  });

  const [showPromptInfo, setShowPromptInfo] = useState(false);

  const handleGenerate = async () => {
    if (!apiKey && !process.env.API_KEY) {
      setResult(prev => ({ 
        ...prev, 
        error: "Access Denied: Please enter a valid Gemini API Key to power the studio." 
      }));
      return;
    }

    setResult(prev => ({ ...prev, loading: true, error: null, generatedPrompt: null }));
    
    // Store the prompt logic used for display
    const debugPrompt = constructPrompt(inputs, !!sourceImage);

    try {
      const generatedImageBase64 = await generateFoodImage(inputs, sourceImage, apiKey);
      setResult({
        imageUrl: generatedImageBase64,
        loading: false,
        error: null,
        generatedPrompt: debugPrompt
      });
    } catch (err: any) {
      setResult({
        imageUrl: null,
        loading: false,
        error: err.message || "Something went wrong in the studio.",
        generatedPrompt: debugPrompt
      });
    }
  };

  return (
    <div className="min-h-screen bg-studio-900 text-gray-100 flex flex-col font-sans selection:bg-studio-accent selection:text-studio-900">
      
      {/* Header */}
      <header className="border-b border-studio-800 bg-studio-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-studio-accent rounded flex items-center justify-center text-studio-900">
              <Aperture size={20} strokeWidth={2.5} />
            </div>
            <h1 className="text-xl font-serif font-bold tracking-tight text-white">
              GourmetAI <span className="text-studio-accent font-light">Studio</span>
            </h1>
          </div>
          <div className="text-xs font-mono text-studio-muted uppercase tracking-widest hidden sm:block">
            Phase One IQ4 Emulator Active
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* Left Column: Controls (4/12) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* API Key Section */}
            <section className="bg-studio-800/20 rounded-2xl p-6 border border-studio-800 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-2 opacity-10">
                 <Key size={64} />
               </div>
               <h2 className="text-sm uppercase tracking-wider text-studio-muted font-bold mb-4 flex items-center gap-2 relative z-10">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Studio Access
              </h2>
              <div className="space-y-3 relative z-10">
                <label className="text-xs font-medium text-studio-muted block">Gemini API Key</label>
                <input
                    type="password"
                    value={apiKey}
                    onChange={handleApiKeyChange}
                    placeholder="Paste your API key here..."
                    className="w-full bg-studio-900/50 border border-studio-700 rounded-lg px-4 py-2 text-white text-sm placeholder-studio-700 focus:outline-none focus:border-studio-accent transition-all shadow-inner"
                />
                <p className="text-[10px] text-studio-600">
                  Your key is stored locally for future sessions.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-sm uppercase tracking-wider text-studio-muted font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-studio-accent rounded-full"></span>
                Source Material
              </h2>
              <ImageUploader 
                selectedFile={sourceImage} 
                onFileSelect={setSourceImage} 
              />
            </section>

            <section className="bg-studio-800/20 rounded-2xl p-6 border border-studio-800">
              <h2 className="text-sm uppercase tracking-wider text-studio-muted font-bold mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-studio-accent rounded-full"></span>
                Art Direction
              </h2>
              <Controls 
                inputs={inputs} 
                setInputs={setInputs} 
                isGenerating={result.loading}
                onGenerate={handleGenerate}
                hasImage={!!sourceImage}
              />
            </section>
            
            {/* Tech Specs Decoration */}
            <div className="text-[10px] text-studio-700 font-mono space-y-1 p-4 border-t border-studio-800">
              <p>SYSTEM_CORE: Hybrid Professional Studio</p>
              <p>FAIL_SAFE: ACTIVE</p>
              <p>LENS: 80mm Schneider Kreuznach</p>
            </div>
          </div>

          {/* Right Column: Preview/Result (8/12) */}
          <div className="lg:col-span-8 flex flex-col h-full min-h-[500px]">
            <div className="flex-1 relative rounded-2xl overflow-hidden bg-black border border-studio-800 shadow-2xl flex items-center justify-center group">
              
              {/* Background Grid Pattern */}
              <div className="absolute inset-0 opacity-10" 
                style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }} 
              />

              {result.loading ? (
                <div className="flex flex-col items-center gap-4 z-10">
                   <div className="relative w-20 h-20">
                     <div className="absolute inset-0 border-4 border-studio-800 rounded-full"></div>
                     <div className="absolute inset-0 border-4 border-t-studio-accent rounded-full animate-spin"></div>
                   </div>
                   <p className="font-serif text-xl animate-pulse text-studio-accent">Developing Raw Negative...</p>
                   <p className="text-sm text-studio-muted">Applying color grading and optics</p>
                </div>
              ) : result.error ? (
                <div className="text-red-400 text-center max-w-md p-8 bg-studio-900/80 rounded-xl border border-red-900/50 backdrop-blur">
                  <p className="font-bold text-lg mb-2">Studio Error</p>
                  <p>{result.error}</p>
                </div>
              ) : result.imageUrl ? (
                <div className="relative w-full h-full flex items-center justify-center bg-zinc-900">
                  <img 
                    src={result.imageUrl} 
                    alt="Generated Masterpiece" 
                    className="max-w-full max-h-full object-contain shadow-2xl"
                  />
                  
                  {/* Overlay Controls */}
                  <div className="absolute bottom-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button 
                      onClick={() => setShowPromptInfo(!showPromptInfo)}
                      className="p-3 bg-black/60 hover:bg-black/80 text-white rounded-full backdrop-blur border border-white/10 transition-colors"
                      title="View Prompt Logic"
                    >
                      <Info size={20} />
                    </button>
                    <a 
                      href={result.imageUrl} 
                      download={`gourmet-ai-${Date.now()}.png`}
                      className="p-3 bg-studio-accent hover:bg-yellow-500 text-studio-900 rounded-full shadow-lg shadow-studio-accent/20 transition-colors"
                      title="Download RAW"
                    >
                      <Download size={20} />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-center z-10 text-studio-700">
                  <Camera size={64} className="mx-auto mb-4 opacity-20" />
                  <p className="font-serif text-2xl text-studio-muted">Studio Ready</p>
                  <p className="text-sm mt-2">Configure art direction to begin shoot</p>
                </div>
              )}
            </div>

            {/* Prompt Debugger / Info Panel */}
            {showPromptInfo && result.generatedPrompt && (
              <div className="mt-4 p-4 rounded-xl bg-studio-800/50 border border-studio-700 text-xs font-mono text-studio-muted overflow-x-auto">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-studio-accent">LOGIC_CONTROLLER OUTPUT</span>
                  <button onClick={() => setShowPromptInfo(false)} className="hover:text-white"><Maximize2 size={12}/></button>
                </div>
                <pre className="whitespace-pre-wrap">{result.generatedPrompt}</pre>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}