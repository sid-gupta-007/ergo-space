import React, { useState, useRef } from 'react';
import { Header } from './components/Header';
import { ImageUpload } from './components/ImageUpload';
import { ReportViewer } from './components/ReportViewer';
import { analyzeWorkspace } from './services/gemini';
import { AppState, ImageFile } from './types';
import { Loader2, ArrowRight, AlertCircle, RefreshCw, Sparkles, MoveRight, Maximize2, Upload } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedImage, setSelectedImage] = useState<ImageFile | null>(null);
  const [report, setReport] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  
  // Ref to trigger file input from the main CTA button
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelected = (image: ImageFile | null) => {
    setSelectedImage(image);
    setAppState(AppState.IDLE);
    setReport('');
    setError(null);
  };

  const handleMainAction = async () => {
    if (!selectedImage) {
      // If no image, trigger the file input
      fileInputRef.current?.click();
    } else {
      // If image exists, proceed to analyze
      setAppState(AppState.ANALYZING);
      setError(null);

      try {
        const result = await analyzeWorkspace(selectedImage.base64, selectedImage.mimeType);
        setReport(result);
        setAppState(AppState.SUCCESS);
      } catch (err) {
        console.error(err);
        setError("Failed to analyze the image. Please try again.");
        setAppState(AppState.ERROR);
      }
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setReport('');
    setAppState(AppState.IDLE);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#2e1065] text-white selection:bg-violet-500 selection:text-white pb-12">
      <Header />

      <main className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 mt-8">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-[minmax(200px,auto)]">
          
          {/* 1. Hero / Main Info Section (Top Left) */}
          <div className="lg:col-span-7 bg-violet-50 rounded-[2.5rem] p-8 sm:p-12 text-violet-950 flex flex-col justify-between relative overflow-hidden group min-h-[500px]">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-200 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60"></div>
            
            <div className="relative z-10 space-y-6">
               <div className="inline-flex items-center gap-2 border border-violet-200 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold tracking-wide">
                  <span>Powered by AI</span>
               </div>
               
               <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.1]">
                 Transforming <br/>
                 <span className="text-violet-600">workspaces</span> with <br/>
                 innovation
               </h1>
            </div>

            {/* Action Bar inside Hero */}
            <div className="mt-12 relative z-10">
               {appState === AppState.ANALYZING ? (
                 <button disabled className="w-full sm:w-auto bg-violet-950 text-white px-8 py-5 rounded-full font-bold flex items-center gap-3 cursor-wait shadow-lg shadow-violet-200/50 transition-all duration-300 border border-violet-800/20">
                   <div className="relative flex items-center justify-center">
                      <div className="absolute inset-0 bg-violet-400 blur-md rounded-full animate-pulse opacity-75"></div>
                      <Loader2 className="w-6 h-6 animate-spin relative z-10 text-white" />
                   </div>
                   <span className="animate-pulse">Analyzing Environment...</span>
                 </button>
               ) : appState === AppState.SUCCESS ? (
                  <button onClick={handleReset} className="w-full sm:w-auto bg-white border-2 border-violet-100 text-violet-900 px-8 py-5 rounded-full font-bold flex items-center gap-3 hover:bg-violet-50 transition-colors">
                    <RefreshCw className="w-5 h-5" />
                    Reset Analysis
                  </button>
               ) : (
                 <button 
                   onClick={handleMainAction}
                   className={`
                     w-full sm:w-auto px-10 py-5 rounded-full font-bold text-lg flex items-center justify-between gap-6 transition-all duration-300
                     ${!selectedImage 
                       ? 'bg-violet-950 text-white hover:bg-violet-900 shadow-xl shadow-violet-200/50' 
                       : 'bg-black text-white hover:scale-105 hover:shadow-xl hover:shadow-violet-500/20'
                     }
                   `}
                 >
                   <span>{selectedImage ? 'Analyze Now' : 'Select an Image'}</span>
                   <div className="bg-white/20 p-1 rounded-full">
                     {selectedImage ? <ArrowRight className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
                   </div>
                 </button>
               )}
               {error && <p className="mt-4 text-red-600 font-medium flex items-center gap-2"><AlertCircle className="w-4 h-4" />{error}</p>}
            </div>
          </div>

          {/* 2. Visual / Upload Section (Top Right) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
             <div className="flex-grow bg-violet-800 rounded-[2.5rem] p-2 relative overflow-hidden min-h-[400px]">
                <ImageUpload 
                    onImageSelected={handleImageSelected} 
                    selectedImage={selectedImage}
                    disabled={appState === AppState.ANALYZING}
                    inputRef={fileInputRef}
                />
             </div>
             
             {/* Decorative Pill Card */}
             <div className="bg-white rounded-[2rem] p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="bg-violet-100 p-3 rounded-full">
                      <Maximize2 className="w-6 h-6 text-violet-600" />
                   </div>
                   <div>
                      <h3 className="font-bold text-violet-950">Spatial Scan</h3>
                      <p className="text-sm text-violet-500"><h4>Detects depth & distances</h4></p>
                   </div>
                </div>
             </div>
          </div>

          {/* 3. Report Section (Full Width Bottom) - Only visible when report exists */}
          {report && (
            <div className="lg:col-span-12 mt-6">
              <ReportViewer report={report} />
            </div>
          )}
          
          {/* 4. Tips / Filler (Bottom Left) - Only visible when NO report */}
          {!report && (
             <div className="lg:col-span-4 bg-white rounded-[2.5rem] p-8 text-violet-950 flex flex-col justify-center min-h-[250px]">
                <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center mb-4">
                   <Sparkles className="w-6 h-6 text-violet-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">AI Assistant</h3>
                <p className="text-violet-600 leading-relaxed text-sm">
                  <h4>
                    Our Gemini model analyzes lighting, angles, and equipment placement to provide pro-level advice.
                  </h4>
                </p>
             </div>
          )}

          {/* 5. Feature Graphic (Bottom Right) - Only visible when NO report */}
          {!report && (
             <div className="lg:col-span-8 bg-violet-900 rounded-[2.5rem] p-8 relative overflow-hidden min-h-[250px] flex items-center">
                 <div className="absolute inset-0 bg-gradient-to-r from-violet-900 to-indigo-900"></div>
                 {/* Abstract Chart visualization */}
                 <div className="absolute right-8 bottom-8 flex items-end gap-3 opacity-50">
                    <div className="w-8 h-12 bg-violet-500 rounded-t-lg"></div>
                    <div className="w-8 h-20 bg-violet-400 rounded-t-lg"></div>
                    <div className="w-8 h-16 bg-violet-600 rounded-t-lg"></div>
                    <div className="w-8 h-32 bg-white rounded-t-lg"></div>
                    <div className="w-8 h-24 bg-violet-300 rounded-t-lg"></div>
                 </div>

                 <div className="relative z-10 max-w-md">
                    <h3 className="text-2xl font-bold text-white mb-2">Detailed Ergonomics</h3>
                    <p className="text-violet-200">
                       Get a comprehensive breakdown of your desk setup with actionable insights to reduce strain.
                    </p>
                    <div className="mt-6 flex items-center gap-2 text-sm font-bold text-white">
                       <span className="bg-white/10 px-3 py-1 rounded-full border border-white/20">ISO 9241 compliant logic</span>
                    </div>
                 </div>
             </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;