"use client";

import { motion } from "framer-motion";

export default function LoveNotesSection() {
  return (
    <section className="relative py-32 px-6 md:px-12 bg-transparent">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        
        {/* Soft orb background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-pink-500/10 blur-[100px] rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-20 shadow-[0_0_50px_rgba(255,255,255,0.03)]"
        >
          <div className="text-pink-300 text-4xl mb-6 md:mb-8 opacity-50">❝</div>
          <h2 className="text-xl md:text-4xl font-light text-white leading-relaxed mb-8 md:mb-10 text-glow">
            "You have this incredible way of making the world feel softer, warmer, and endlessly more beautiful just by being exactly who you are."
          </h2>
          <div className="w-16 h-[1px] bg-white/20 mx-auto mb-6" />
          <p className="text-pink-200/80 font-light tracking-widest text-sm uppercase">
            A note from the heart
          </p>
        </motion.div>
        
      </div>
    </section>
  );
}
