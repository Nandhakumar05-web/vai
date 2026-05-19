"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { Play } from "lucide-react";

export default function IntroOverlay() {
  const { scrollY } = useScroll();
  const [opacity, setOpacity] = useState(1);
  const [pointerEvents, setPointerEvents] = useState<"auto" | "none">("auto");
  const [hasClicked, setHasClicked] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      const newOpacity = Math.max(0, 1 - latest / 300);
      setOpacity(newOpacity);
      if (newOpacity === 0) {
        setPointerEvents("none");
      } else {
        setPointerEvents("auto");
      }
    });
  }, [scrollY]);

  return (
    <motion.div
      style={{ opacity, pointerEvents }}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#050205] text-center"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,182,193,0.05)_0%,transparent_60%)] pointer-events-none" />
      
      <motion.p 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
        className="text-white/60 text-lg md:text-xl font-light mb-6 tracking-wide"
      >
        A little surprise for someone special ✨
      </motion.p>
      
      <motion.h1 
        initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ delay: 1.5, duration: 2, ease: "easeOut" }}
        className="text-5xl md:text-7xl font-light text-pink-100 text-glow tracking-tight mb-12"
      >
        For Vaidhegi 💖
      </motion.h1>

      {!hasClicked ? (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1 }}
          onClick={() => setHasClicked(true)}
          className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full backdrop-blur-xl transition-all duration-500 shadow-[0_0_40px_rgba(255,182,193,0.2)] hover:shadow-[0_0_60px_rgba(255,182,193,0.4)] hover:scale-105 cursor-pointer z-50"
        >
          <Play className="w-5 h-5 text-pink-200 ml-1" />
          <span className="text-white/90 font-medium tracking-wide">
            Play Music & Start
          </span>
        </motion.button>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-white/40 text-sm tracking-widest flex flex-col items-center gap-4"
        >
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            SCROLL SLOWLY
          </motion.span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      )}
    </motion.div>
  );
}
