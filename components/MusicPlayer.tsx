"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    try {
      audioRef.current = new Audio("/music/thangachi.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.4;

      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch((e) => {
            console.warn("Autoplay blocked or invalid source:", e);
            setIsPlaying(false);
          }); 
      }
    } catch (error) {
      console.warn("Audio initialization failed:", error);
    }

    // --- Autoplay unlocker ---
    // If the browser blocks autoplay, the very first time the user clicks or scrolls anywhere, it will start.
    const unlockAudio = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(console.warn);
      }
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("scroll", unlockAudio);
    };

    window.addEventListener("click", unlockAudio);
    window.addEventListener("touchstart", unlockAudio);
    window.addEventListener("scroll", unlockAudio, { once: true });

    // --- Cross-tab communication ---
    // Listens for the Surprise Tab to send a signal to stop this music
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "stop-main-music") {
        if (audioRef.current) {
          audioRef.current.pause();
          setIsPlaying(false);
        }
      }
    };
    window.addEventListener("storage", handleStorage);

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("scroll", unlockAudio);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => setIsPlaying(true))
            .catch(e => console.warn("Play blocked:", e));
        } else {
          setIsPlaying(true);
        }
      }
    } catch (error) {
      console.warn("Toggle play failed:", error);
    }
  };

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      onClick={togglePlay}
      className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 p-3 md:p-4 rounded-full backdrop-blur-xl bg-white/10 border border-white/15 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,182,193,0.4)] transition-all duration-300 group"
    >
      <div className="absolute inset-0 rounded-full bg-pink-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      {isPlaying ? (
        <Volume2 className="w-6 h-6 text-white/90 relative z-10" />
      ) : (
        <VolumeX className="w-6 h-6 text-white/90 relative z-10" />
      )}
    </motion.button>
  );
}
