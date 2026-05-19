"use client";

import { motion } from "framer-motion";

export default function GallerySection() {
  const mediaItems = [
    {
      type: "video",
      src: "/Image/7.mp4",
    },
    {
      type: "image",
      src: "/Image/1.png",
    },
    {
      type: "image",
      src: "/Image/2.png",
    },
    {
      type: "image",
      src: "/Image/3.png",
    },
    {
      type: "image",
      src: "/Image/4.png",
    },
    {
      type: "image",
      src: "/Image/5.png",
    },
    {
      type: "image",
      src: "/Image/6.png",
    }
  ];

  return (
    <section className="relative py-32 px-6 md:px-12 bg-transparent overflow-hidden">
      {/* Soft cinematic background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,182,193,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4 text-glow">
            Fragments of Magic ✨
          </h2>
          <p className="text-white/50 text-lg font-light max-w-xl mx-auto">
            Captured memories that tell our beautiful story.
          </p>
        </motion.div>

        {/* True CSS Masonry Layout */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {mediaItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (idx % 3) * 0.15, duration: 0.8, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[2rem] bg-white/5 border border-white/10 group shadow-[0_8px_30px_rgba(0,0,0,0.5)] break-inside-avoid w-full h-auto flex"
            >
              {/* Glassmorphic hover glare */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none translate-x-[-100%] group-hover:translate-x-[100%] ease-in-out" />
              
              {item.type === "video" ? (
                <div className="w-full h-auto relative">
                  {/* Overlay for hover effects */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/0 transition-colors duration-1000 z-10 pointer-events-none rounded-[2rem]" />
                  <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-md bg-black/20">
                      <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white/80 border-b-[8px] border-b-transparent ml-1" />
                    </div>
                  </div>
                  <video 
                    src={item.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-auto block rounded-[2rem]"
                  />
                </div>
              ) : (
                <img 
                  src={item.src} 
                  alt={`Memory ${idx}`} 
                  className="w-full h-auto block filter brightness-75 group-hover:brightness-100 transition-all duration-1000 rounded-[2rem]"
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
