import React, { useState, useRef } from 'react';
import { ArtStyle, AspectRatio, GenerationConfig, ReferenceImage } from '../types';

interface GeneratorFormProps {
  isLoading: boolean;
  onSubmit: (config: GenerationConfig) => void;
}

export const GeneratorForm: React.FC<GeneratorFormProps> = ({ isLoading, onSubmit }) => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<ArtStyle>(ArtStyle.None);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.Square);
  const [referenceImage, setReferenceImage] = useState<ReferenceImage | undefined>(undefined);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    onSubmit({ prompt, style, aspectRatio, referenceImage });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check for max size (optional, e.g., 4MB)
      if (file.size > 4 * 1024 * 1024) {
        alert("Image is too large. Please select an image under 4MB.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviewUrl(result);
        
        // Extract base64 data and mime type
        // result format is "data:image/jpeg;base64,......"
        const matches = result.match(/^data:(.+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          setReferenceImage({
            mimeType: matches[1],
            data: matches[2]
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setReferenceImage(undefined);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Prompt Input */}
        <div className="space-y-2">
          <label htmlFor="prompt" className="block text-sm font-medium text-slate-300">
            Image Description
          </label>
          <div className="relative group">
            <textarea
              id="prompt"
              rows={3}
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-banana-500/50 focus:border-banana-500 transition-all resize-none shadow-inner"
              placeholder="A futuristic city with flying cars at sunset..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading}
            />
            <div className="absolute bottom-2 right-2 text-xs text-slate-500 pointer-events-none">
              {prompt.length} chars
            </div>
          </div>
        </div>

        {/* Reference Image Upload */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-300">
            Reference Image (Optional)
          </label>
          
          {!previewUrl ? (
             <div 
               onClick={() => !isLoading && fileInputRef.current?.click()}
               className={`
                 w-full border-2 border-dashed border-slate-700 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all
                 ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:border-banana-500/50 hover:bg-slate-900/40'}
               `}
             >
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-slate-500 mb-2">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
               </svg>
               <p className="text-sm text-slate-400 font-medium">Click to upload an image to edit</p>
               <p className="text-xs text-slate-600 mt-1">JPG, PNG supported</p>
             </div>
          ) : (
            <div className="relative inline-block rounded-xl overflow-hidden group border border-slate-700">
               <img src={previewUrl} alt="Reference" className="h-32 w-auto object-cover" />
               <button 
                 type="button"
                 onClick={clearImage}
                 disabled={isLoading}
                 className="absolute top-1 right-1 bg-slate-900/80 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               </button>
               <div className="absolute bottom-0 inset-x-0 bg-slate-900/70 p-1 text-center">
                 <p className="text-[10px] text-white">Reference</p>
               </div>
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/png, image/jpeg, image/webp" 
            onChange={handleFileChange}
            disabled={isLoading}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Style Selection */}
          <div className="space-y-2">
            <label htmlFor="style" className="block text-sm font-medium text-slate-300">
              Artistic Style
            </label>
            <div className="relative">
              <select
                id="style"
                className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-banana-500/50 focus:border-banana-500 transition-all cursor-pointer"
                value={style}
                onChange={(e) => setStyle(e.target.value as ArtStyle)}
                disabled={isLoading}
              >
                {Object.entries(ArtStyle).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Aspect Ratio Selection */}
          <div className="space-y-2">
            <label htmlFor="ratio" className="block text-sm font-medium text-slate-300">
              Aspect Ratio
            </label>
            <div className="relative">
              <select
                id="ratio"
                className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-banana-500/50 focus:border-banana-500 transition-all cursor-pointer"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                disabled={isLoading}
              >
                {Object.entries(AspectRatio).map(([key, value]) => (
                  <option key={key} value={value}>
                    {key} ({value})
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className={`
            w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg tracking-wide transition-all transform
            ${isLoading || !prompt.trim() 
              ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-banana-400 to-orange-500 hover:from-banana-300 hover:to-orange-400 text-slate-900 shadow-lg shadow-banana-500/30 hover:shadow-banana-500/50 hover:-translate-y-0.5 active:translate-y-0'
            }
          `}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Creative...
            </>
          ) : (
            <>
              {referenceImage ? 'Modify Image' : 'Generate Image'}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 01.75.75c0 5.056-2.383 9.555-6.084 12.436-3.118 2.428-7.18 3.559-11.235 3.013l.024.16a2.25 2.25 0 01-4.083 1.558l-1.07-2.323a.75.75 0 01.21-1.01l2.324-1.07a2.25 2.25 0 011.558 4.083l-.16-.024c.546 4.055-1.666 8.117-4.094 11.235zM3.75 16.5a.75.75 0 00.75.75c.985 0 1.944-.1 2.868-.288l.685 1.486a.75.75 0 001.231-.47l.068-.787c.18.06.362.118.545.174a.75.75 0 00.865-1.164 19.577 19.577 0 01-5.186-2.396.75.75 0 00-1.165.865c.536.722 1.135 1.391 1.789 1.996l-.787.067a.75.75 0 00-.47 1.231l1.486.685A20.385 20.385 0 013.75 16.5z" clipRule="evenodd" />
              </svg>
            </>
          )}
        </button>
      </form>
    </div>
  );
};