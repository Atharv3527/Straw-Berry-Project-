"use client";

import { useEffect, useState } from "react";

export default function Preloader({ progress }: { progress: number }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => setIsVisible(false), 800);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-700 pointer-events-none ${
        progress >= 100 ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center w-full max-w-lg px-6">
        
        {/* Title */}
        <h1 className="text-white text-3xl sm:text-4xl tracking-[0.4em] font-light mb-8 flex items-center justify-center">
          STRAWBERRY
        </h1>
        
        {/* Loading Bar Container */}
        <div className="w-[300px] h-[3px] bg-[#222222] mb-6 flex overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Loading Text */}
        <p className="text-[#777777] font-mono text-[10px] sm:text-xs tracking-widest uppercase">
          LOADING EXPERIENCE {progress}%
        </p>

      </div>
    </div>
  );
}
