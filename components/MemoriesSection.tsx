"use client";

import { motion } from "framer-motion";

export default function MemoriesSection() {
  const cards = [
    { title: "The First Time", text: "When everything changed in the best possible way." },
    { title: "Endless Laughter", text: "Those 2AM moments that turned into lifelong memories." },
    { title: "Beautiful Journey", text: "Every single day feels brighter with your energy." }
  ];

  return (
    <section className="relative py-32 px-6 md:px-12 bg-transparent overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(255,182,193,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6 text-glow">
            Moments we cherish.
          </h2>
          <p className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto">
            Some chapters in life are just too beautiful not to replay.
            Here is to the chapters we've written, and the ones yet to come.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group relative h-[400px] rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-500 cursor-pointer"
            >
              {/* Inner card glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-[#050205] via-[#050205]/80 to-transparent">
                <h3 className="text-2xl text-white font-light mb-3 tracking-wide">{card.title}</h3>
                <p className="text-white/60 font-light leading-relaxed">
                  {card.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
