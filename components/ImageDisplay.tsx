import React from 'react';
import { GeneratedImage } from '../types';

interface ImageDisplayProps {
  imageData: GeneratedImage | null;
  isLoading: boolean;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageData, isLoading }) => {
  if (isLoading) {
    return (
      <div className="w-full h-[500px] bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl flex flex-col items-center justify-center p-8 animate-pulse shadow-xl">
        <div className="w-20 h-20 border-4 border-banana-500/30 border-t-banana-500 rounded-full animate-spin mb-6"></div>
        <p className="text-banana-400 font-medium text-lg">Dreaming up pixels...</p>
        <p className="text-slate-500 text-sm mt-2">This usually takes about 5-10 seconds</p>
      </div>
    );
  }

  if (!imageData) {
    return (
      <div className="w-full h-[300px] md:h-[500px] bg-slate-800/30 border border-slate-700/50 border-dashed rounded-2xl flex flex-col items-center justify-center text-slate-500 p-8 group transition-colors hover:border-slate-600">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mb-4 opacity-50 group-hover:opacity-80 transition-opacity group-hover:text-banana-400">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
        <p className="text-lg font-medium">Your masterpiece awaits</p>
        <p className="text-sm mt-1 text-center max-w-xs">Enter a description above and choose a style to generate an image.</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 md:p-6 shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
      <div className="relative group rounded-xl overflow-hidden bg-black flex justify-center items-center">
        {/* The image itself */}
        <img 
          src={imageData.url} 
          alt={imageData.prompt} 
          className="max-w-full max-h-[70vh] object-contain shadow-2xl"
          loading="lazy"
        />
        
        {/* Overlay for actions */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <p className="text-white font-medium line-clamp-2 mb-2">{imageData.prompt}</p>
          <div className="flex items-center gap-2 text-xs text-slate-300 mb-4">
             <span className="bg-white/20 px-2 py-1 rounded backdrop-blur-md">{imageData.style}</span>
             <span className="bg-white/20 px-2 py-1 rounded backdrop-blur-md">{imageData.ratio}</span>
          </div>
          <a 
            href={imageData.url} 
            download={`nano-banana-${Date.now()}.png`}
            className="inline-flex items-center justify-center bg-white text-slate-900 font-bold py-2 px-4 rounded-lg hover:bg-banana-400 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M12 12.75l-4.5-4.5m0 0l4.5-4.5m-4.5 4.5h15" />
            </svg>
            Download Image
          </a>
        </div>
      </div>
    </div>
  );
};