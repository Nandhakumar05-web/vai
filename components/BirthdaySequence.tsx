"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, motion, AnimatePresence } from "framer-motion";
import SequenceText from "./SequenceText";

const TOTAL_FRAMES = 240;

export default function BirthdaySequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Extremely smooth spring interpolation for scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 25,
    restDelta: 0.001
  });

  const [currentFrame, setCurrentFrame] = useState(1);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  useEffect(() => {
    const loadImages = async () => {
      const firstImg = new Image();
      firstImg.src = `/Image/ezgif-frame-001.jpg`;
      await new Promise((resolve) => {
        firstImg.onload = () => {
          imagesRef.current[1] = firstImg;
          setImagesLoaded(1);
          resolve(null);
        };
        firstImg.onerror = () => resolve(null);
      });

      for (let i = 2; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        const frameNumber = i.toString().padStart(3, "0");
        img.src = `/Image/ezgif-frame-${frameNumber}.jpg`;
        img.onload = () => {
          imagesRef.current[i] = img;
          setImagesLoaded(prev => prev + 1);
        };
      }
    };
    loadImages();
  }, []);

  useEffect(() => {
    let animationFrameId: number;

    const render = () => {
      if (!canvasRef.current || imagesLoaded < 1) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      
      const img = imagesRef.current[currentFrame];
      if (!img) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    render();

    const handleResize = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [currentFrame, imagesLoaded]);

  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (latest) => {
      const frameIndex = Math.min(
        TOTAL_FRAMES,
        Math.max(1, Math.floor(latest * TOTAL_FRAMES) + 1)
      );
      setCurrentFrame(frameIndex);
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  // Shake Transformation (Surprise Moment 3)
  const isShaking = currentFrame >= 100 && currentFrame <= 130;
  const shakeIntensity = isShaking ? Math.sin(currentFrame * 2) * 8 : 0;
  const pulseScale = isShaking ? 1 + Math.sin(currentFrame) * 0.03 : 1;
  const pulseOpacity = isShaking ? 0.8 + Math.random() * 0.2 : 1;
  const blurAmount = isShaking ? "blur(0px) contrast(1.1) brightness(1.2)" : "blur(0px) contrast(1) brightness(1)";
  const rgbShift = isShaking ? "drop-shadow(3px 0px 0px rgba(255,0,0,0.5)) drop-shadow(-3px 0px 0px rgba(0,255,255,0.5))" : "none";

  // Name Reveal (Surprise Moment 2)
  const showNameReveal = currentFrame >= 85 && currentFrame <= 105;
  
  // Birthday Explosion (Surprise Moment 4)
  const showExplosion = currentFrame >= 160;

  return (
    <div ref={containerRef} className="relative w-full h-[600vh]">
      {/* Fixed Background Container */}
      <div className="fixed top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center z-0">
        
        {imagesLoaded === 0 && (
          <div className="absolute z-10 flex flex-col items-center justify-center text-white/50">
            <div className="w-8 h-8 border-2 border-pink-500/50 border-t-pink-500 rounded-full animate-spin mb-4" />
            <p className="text-sm tracking-widest">LOADING MEMORIES...</p>
          </div>
        )}

        <motion.canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover transition-transform"
          style={{
            x: shakeIntensity,
            y: shakeIntensity * 0.5,
            scale: pulseScale,
            opacity: pulseOpacity,
            filter: blurAmount + " " + rgbShift,
            transition: isShaking ? "none" : "filter 0.5s ease-out, opacity 0.5s ease-out, transform 0.5s ease-out"
          }}
        />

        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#050205_120%)] pointer-events-none z-10" />

        {/* SURPRISE MOMENT 2: Name Reveal */}
        <AnimatePresence>
          {showNameReveal && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
              animate={{ opacity: 0.6, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 mix-blend-overlay"
            >
              <h1 className="text-[12vw] font-black text-white/40 tracking-widest text-center select-none" style={{ textShadow: "0 0 40px rgba(255,255,255,0.8)" }}>
                VAIDHEGI
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SURPRISE MOMENT 4: Birthday Explosion (Cinematic Bloom) */}
        <AnimatePresence>
          {showExplosion && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
              className="absolute inset-0 pointer-events-none z-30"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/10 via-pink-500/10 to-transparent mix-blend-screen" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.15)_0%,transparent_60%)]" />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,0.05),transparent,rgba(255,215,0,0.05),transparent)] rounded-full blur-3xl"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Text System uses the smoothed spring progress */}
        <SequenceText progress={smoothProgress} />
      </div>
    </div>
  );
}
