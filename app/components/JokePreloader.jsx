"use client";
import { useState, useEffect } from "react";

export default function JokePreloader({ joke }) {
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // 4 second timer for reading, then start fade out
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Wait for fade-out animation to finish before removing from DOM
      setTimeout(() => setLoading(false), 800);
    }, 6500);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-700 ease-in-out ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Top Scanning Line (Futuristic Progress Bar) */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-slate-50">
        <div className="h-full bg-secondaryText animate-progress-fast shadow-[0_0_8px_rgba(0,0,0,0.1)]"></div>
      </div>

      <div className="max-w-xl px-10 text-center space-y-8">
        {/* Minimalist Status Indicator */}
        <div className="flex items-center justify-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-secondaryText animate-pulse"></span>
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-secondaryText/60">
            System.Initialize
          </span>
        </div>

        {/* The Joke Content */}
        <div className="space-y-6">
          <h2 className="text-xl md:text-2xl font-light text-secondaryText leading-relaxed tracking-tight">
            {joke.setup}
          </h2>
          
          <div className="h-[1px] w-12 bg-secondaryText/20 mx-auto"></div>

          <p className="text-lg font-mono text-secondaryText/80 transition-all duration-1000 delay-700 animate-in fade-in slide-in-from-bottom-2">
            {joke.punchline}
          </p>
        </div>
      </div>

      {/* Bottom Corner Coordinates (Optional tech-aesthetic detail) */}
      <div className="absolute bottom-10 left-10 hidden md:block">
        <p className="text-[10px] font-mono text-secondaryText/30 uppercase tracking-widest">
          Est. 2026 // Port_v3
        </p>
      </div>

      <style jsx>{`
        @keyframes progress-fast {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-progress-fast {
          animation: progress-fast 4.7s cubic-bezier(0.1, 0, 0.1, 1) forwards;
        }
      `}</style>
    </div>
  );
}