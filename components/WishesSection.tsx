"use client";

import { motion } from "framer-motion";

export default function WishesSection() {
  const wishes = [
    { text: "May all your beautiful dreams turn into reality this year.", author: "With love" },
    { text: "Here's to celebrating the wonderful, magical person you are.", author: "Always" },
    { text: "Keep shining your radiant light wherever you go.", author: "Forever" }
  ];

  return (
    <section className="relative py-32 px-6 md:px-12 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-5xl font-light text-white mb-16 text-center text-glow"
        >
          Warmest Wishes 🌸
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {wishes.map((wish, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
              className="p-8 md:p-12 rounded-[2rem] bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-xl relative group overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-500/10 blur-[40px] group-hover:bg-pink-500/20 transition-colors duration-500" />
              <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-6 italic relative z-10">
                "{wish.text}"
              </p>
              <p className="text-xs md:text-sm text-pink-300/80 font-medium tracking-widest uppercase relative z-10">
                - {wish.author}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
