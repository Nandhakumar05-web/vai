"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { Play, Pause, Heart } from "lucide-react";

export default function TamilSongSurprise() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const v1Ref = useRef<HTMLVideoElement>(null);
  const v2Ref = useRef<HTMLVideoElement>(null);

  const toggleSurprise = () => {
    if (!audioRef.current) {
      // Create audio object dynamically when user clicks play
      audioRef.current = new Audio("/music/thangachi.mp3"); // Ensure this file exists in /public/music/
      audioRef.current.volume = 0.8;
      audioRef.current.loop = true;
    }

    if (isPlaying) {
      audioRef.current.pause();
      v1Ref.current?.pause();
      v2Ref.current?.pause();
    } else {
      audioRef.current.play().catch(e => console.warn("Audio blocked", e));
      v1Ref.current?.play().catch(e => console.warn("Video blocked", e));
      v2Ref.current?.play().catch(e => console.warn("Video blocked", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="relative py-32 px-6 md:px-12 bg-[#050205] border-t border-white/5 overflow-hidden">
      {/* Soft background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6 text-glow flex items-center justify-center gap-4">
            A Musical Surprise <Heart className="text-pink-400 animate-pulse" />
          </h2>
          <p className="text-white/60 text-lg font-light max-w-xl mx-auto mb-10">
            Click play to unlock the magic and feel the vibe.
          </p>

          <button
            onClick={toggleSurprise}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full backdrop-blur-xl transition-all duration-500 shadow-[0_0_40px_rgba(255,182,193,0.2)] hover:shadow-[0_0_60px_rgba(255,182,193,0.4)] hover:scale-105"
          >
            {isPlaying ? <Pause className="w-5 h-5 text-pink-200" /> : <Play className="w-5 h-5 text-pink-200 ml-1" />}
            <span className="text-white/90 font-medium tracking-wide">
              {isPlaying ? "Pause Surprise" : "Play Surprise"}
            </span>
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Video 1 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-black/40 border border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.5)] group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#050205] via-transparent to-transparent opacity-60 z-10 pointer-events-none" />
            <video
              ref={v1Ref}
              src="/Image/7.mp4"
              loop
              muted
              playsInline
              className={`w-full h-full object-contain transition-all duration-1000 ${isPlaying ? 'scale-100 brightness-100 blur-[0px]' : 'scale-105 brightness-50 blur-[4px]'}`}
            />
          </motion.div>

          {/* Video 2 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-black/40 border border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.5)] group mt-0 md:mt-16"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#050205] via-transparent to-transparent opacity-60 z-10 pointer-events-none" />
            <video
              ref={v2Ref}
              src="/Image/9.mp4"
              loop
              muted
              playsInline
              className={`w-full h-full object-contain transition-all duration-1000 ${isPlaying ? 'scale-100 brightness-100 blur-[0px]' : 'scale-105 brightness-50 blur-[4px]'}`}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
