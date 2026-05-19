"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-black/20 backdrop-blur-md border-b border-white/5" : "bg-transparent"
        }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="font-medium text-lg tracking-wide text-white/90">
          ✨ Birthday Surprise
        </div>
        <div className="px-4 py-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-200 text-sm font-medium backdrop-blur-md shadow-[0_0_15px_rgba(236,72,153,0.15)]">
          For Vaidhegi💖
        </div>
      </div>
    </motion.header>
  );
}
