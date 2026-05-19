"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface SequenceTextProps {
  progress: MotionValue<number>;
}

export default function SequenceText({ progress }: SequenceTextProps) {
  // Adjusted text moments for the 600vh height
  
  // Scene 1: Soft Intro
  const opacity1 = useTransform(progress, [0.02, 0.08, 0.12, 0.18], [0, 1, 1, 0]);
  const y1 = useTransform(progress, [0.02, 0.18], [30, -30]);

  // Scene 2: Transformation Begins
  const opacity2 = useTransform(progress, [0.18, 0.22, 0.28, 0.35], [0, 1, 1, 0]);
  const y2 = useTransform(progress, [0.18, 0.35], [30, -30]);

  // Scene 3: Shake Transition Text (approx frame 100-130 is 0.41 - 0.54)
  const opacity3 = useTransform(progress, [0.38, 0.42, 0.52, 0.56], [0, 1, 1, 0]);
  const y3 = useTransform(progress, [0.38, 0.56], [30, -30]);

  // Scene 4: Birthday Reveal (Frame 160+ is > 0.66)
  const opacity4 = useTransform(progress, [0.65, 0.7, 0.78, 0.82], [0, 1, 1, 0]);
  const y4 = useTransform(progress, [0.65, 0.82], [30, -30]);
  const scale4 = useTransform(progress, [0.65, 0.75], [0.9, 1]);

  // Scene 5: Beautiful Day
  const opacity5 = useTransform(progress, [0.85, 0.88, 0.94, 0.98], [0, 1, 1, 0]);
  const y5 = useTransform(progress, [0.85, 0.98], [30, -30]);

  return (
    <div className="absolute inset-0 pointer-events-none z-40">
      
      {/* Scene 1 */}
      <motion.div 
        style={{ opacity: opacity1, y: y1 }}
        className="absolute top-[20%] left-1/2 -translate-x-1/2 md:left-[10%] md:translate-x-0 w-[90%] md:w-auto"
      >
        <div className="glass-card p-8 md:p-10 max-w-md bg-white/8 backdrop-blur-2xl border border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.25)] rounded-3xl">
          <h2 className="text-3xl md:text-5xl font-light text-white leading-tight mb-4 text-glow">
            Some smiles deserve a whole universe.
          </h2>
        </div>
      </motion.div>

      {/* Scene 2 */}
      <motion.div 
        style={{ opacity: opacity2, y: y2 }}
        className="absolute top-[30%] right-1/2 translate-x-1/2 md:right-[10%] md:translate-x-0 w-[90%] md:w-auto text-center md:text-right"
      >
        <div className="glass-card p-8 md:p-10 max-w-lg mx-auto md:mr-0 bg-white/8 backdrop-blur-2xl border border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.25)] rounded-3xl">
          <h2 className="text-3xl md:text-5xl font-light text-white leading-tight mb-4 text-glow">
            And this moment…
          </h2>
          <p className="text-xl md:text-2xl text-pink-200/90 font-light">
            was made just for you ✨
          </p>
        </div>
      </motion.div>

      {/* Scene 3 */}
      <motion.div 
        style={{ opacity: opacity3, y: y3 }}
        className="absolute bottom-[25%] left-1/2 -translate-x-1/2 md:left-[15%] md:translate-x-0 w-[90%] md:w-auto"
      >
        <div className="glass-card p-8 md:p-10 max-w-lg bg-white/8 backdrop-blur-2xl border border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.25)] rounded-3xl">
          <h2 className="text-3xl md:text-5xl font-light text-white leading-tight mb-4 text-glow">
            From elegance…
          </h2>
          <p className="text-xl md:text-2xl text-orange-200/90 font-light">
            to pure chaos & happiness 💫
          </p>
        </div>
      </motion.div>

      {/* Scene 4: Birthday Explosion Overlay Text */}
      <motion.div 
        style={{ opacity: opacity4, y: y4, scale: scale4 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-auto text-center"
      >
        <div className="glass-card p-8 md:p-20 max-w-[90vw] md:max-w-3xl mx-auto bg-white/5 backdrop-blur-3xl border border-yellow-500/20 shadow-[0_0_80px_rgba(255,215,0,0.15)] rounded-[2rem] md:rounded-[3rem]">
          <h1 className="text-4xl md:text-8xl font-light text-white mb-4 md:mb-6 text-glow tracking-tight" style={{ textShadow: '0 0 40px rgba(255, 182, 193, 0.6)' }}>
            Happy Birthday <br className="hidden md:block"/> Vaidhegi 🎂✨
          </h1>
        </div>
      </motion.div>

      {/* Scene 5 */}
      <motion.div 
        style={{ opacity: opacity5, y: y5 }}
        className="absolute top-[20%] right-1/2 translate-x-1/2 md:right-[15%] md:translate-x-0 w-[90%] md:w-auto text-center md:text-right"
      >
        <div className="glass-card p-8 md:p-10 max-w-md mx-auto md:mr-0 bg-white/8 backdrop-blur-2xl border border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.25)] rounded-3xl">
          <h2 className="text-3xl md:text-4xl font-light text-white leading-tight text-glow">
            A day as beautiful as your smile.
          </h2>
        </div>
      </motion.div>

    </div>
  );
}
