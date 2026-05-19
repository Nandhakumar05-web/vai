"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Gift, Sparkles } from "lucide-react";

export default function FinalLetter() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center py-32 px-6 md:px-12 bg-transparent overflow-hidden">
      {/* Deep cinematic vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050205_100%)] pointer-events-none z-0" />
      
      <div className="relative z-10 text-center w-full px-6 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="gift-box"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0, filter: "blur(10px)" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center gap-8"
            >
              <h2 className="text-3xl md:text-5xl font-light text-white mb-4 text-glow">
                One Last Thing...
              </h2>
              
              <a
                href="/surprise"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col items-center justify-center gap-6 cursor-pointer focus:outline-none"
              >
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: [-2, 2, -2, 2, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-pink-500/10 border border-pink-400/30 flex items-center justify-center shadow-[0_0_50px_rgba(255,182,193,0.15)] group-hover:shadow-[0_0_80px_rgba(255,182,193,0.4)] group-hover:bg-pink-500/20 backdrop-blur-xl transition-all duration-500"
                >
                  <Gift className="w-12 h-12 md:w-16 md:h-16 text-pink-200 group-hover:text-pink-100 transition-colors" />
                </motion.div>
                
                <p className="text-pink-300/80 tracking-[0.3em] font-medium uppercase text-xs md:text-sm animate-pulse flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Tap to Open Surprise <Sparkles className="w-4 h-4" />
                </p>
              </a>
            </motion.div>
          ) : (
            <motion.div
              key="final-message"
              initial={{ scale: 0.8, opacity: 0, filter: "blur(20px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="flex flex-col items-center relative w-full max-w-4xl mx-auto"
            >
              {/* Confetti / Bloom Explosion Effect */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] md:w-[80vw] md:h-[80vw] bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.15)_0%,transparent_60%)] blur-[40px] pointer-events-none -z-10" />
              
              <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-10 md:p-20 rounded-[3rem] shadow-[0_0_100px_rgba(255,182,193,0.15)] w-full">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-8 text-glow tracking-wide">
                  Keep smiling. <br className="md:hidden" /> Keep shining. <br /> Keep being magical ✨
                </h2>
                
                <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-pink-400/50 to-transparent mx-auto mb-10" />
                
                <p className="text-xl md:text-2xl text-pink-200/80 font-light italic mb-12">
                  Wishing you the happiest birthday ever.
                </p>

                <div className="inline-flex px-8 py-3 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-200 text-sm md:text-base font-medium backdrop-blur-md shadow-[0_0_30px_rgba(236,72,153,0.2)]">
                  We love you! ❤️
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
