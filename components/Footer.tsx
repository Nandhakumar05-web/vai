"use client";

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/5 pt-16 pb-8 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[50%] h-[100px] bg-pink-500/5 blur-[80px] pointer-events-none" />
      
      <div className="container mx-auto px-6 flex flex-col items-center justify-center relative z-10">
        <h2 className="text-2xl md:text-3xl font-light text-white/90 mb-4 tracking-wide text-glow">
          Crafted with love ✨
        </h2>
        <p className="text-white/40 text-sm mb-12">
          Made for memories.
        </p>
        <div className="w-full flex justify-between items-center border-t border-white/5 pt-6 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Birthday Surprise</p>
          <p>For Vaidhegi</p>
        </div>
      </div>
    </footer>
  );
}
