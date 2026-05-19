"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Heart, Play, Pause } from "lucide-react";

export default function SurprisePage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const v1Ref = useRef<HTMLVideoElement>(null);
  const v2Ref = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/music/thangachi.mp3"); // Your Tamil song
      audioRef.current.loop = true;
      audioRef.current.volume = 0.8;
    }

    if (isPlaying) {
      audioRef.current.pause();
      v1Ref.current?.pause();
      v2Ref.current?.pause();
    } else {
      // Send cross-tab signal to stop the main page's music player
      localStorage.setItem("stop-main-music", Date.now().toString());
      
      audioRef.current.play().catch(console.warn);
      v1Ref.current?.play().catch(console.warn);
      v2Ref.current?.play().catch(console.warn);
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <main className="min-h-screen bg-[#050205] text-white flex flex-col items-center justify-center p-6 md:p-12 selection:bg-[#ffb6c1] selection:text-[#2d102f] relative overflow-hidden">
      {/* Cinematic bloom */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,182,193,0.1)_0%,transparent_60%)] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-10 mb-12"
      >
        <h1 className="text-4xl md:text-6xl font-light mb-6 text-glow flex items-center justify-center gap-4">
          The Final Surprise <Heart className="text-pink-400 animate-pulse w-8 h-8 md:w-12 md:h-12" />
        </h1>
        <p className="text-pink-200/80 text-lg md:text-xl font-light mb-8 max-w-2xl mx-auto">
          Some memories are too beautiful to stay hidden. Hit play to experience the magic.
        </p>

        <button 
          onClick={togglePlay}
          className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full backdrop-blur-xl transition-all duration-500 shadow-[0_0_40px_rgba(255,182,193,0.2)] hover:shadow-[0_0_60px_rgba(255,182,193,0.4)] hover:scale-105"
        >
          {isPlaying ? <Pause className="w-5 h-5 text-pink-200" /> : <Play className="w-5 h-5 text-pink-200 ml-1" />}
          <span className="text-white/90 font-medium tracking-wide">
            {isPlaying ? "Pause Magic" : "Play Magic"}
          </span>
        </button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative aspect-video md:aspect-[4/5] rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] group"
        >
          {/* Overlay for brightness effect instead of CSS filter on video */}
          <div className={`absolute inset-0 bg-black transition-opacity duration-1000 z-10 pointer-events-none ${isPlaying ? 'opacity-0' : 'opacity-50'}`} />
          <video 
            ref={v1Ref}
            src="/Image/7.mp4" 
            loop 
            muted 
            playsInline
            className="w-full h-full object-contain"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative aspect-video md:aspect-[4/5] rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] group mt-0 md:mt-16"
        >
          {/* Overlay for brightness effect instead of CSS filter on video */}
          <div className={`absolute inset-0 bg-black transition-opacity duration-1000 z-10 pointer-events-none ${isPlaying ? 'opacity-0' : 'opacity-50'}`} />
          <video 
            ref={v2Ref}
            src="/Image/8.mp4" 
            loop 
            muted 
            playsInline
            className="w-full h-full object-contain"
          />
        </motion.div>
      </div>
    </main>
  );
}
