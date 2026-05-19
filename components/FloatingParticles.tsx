"use client";

import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";

export default function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const currentScrollRef = useRef(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      currentScrollRef.current = v;
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type Particle = { x: number, y: number, radius: number, speed: number, type: 'sparkle' | 'dust' | 'petal', opacity: number };
    let particles: Particle[] = [];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const particleCount = window.innerWidth < 768 ? 30 : 60;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2 + 0.5,
          speed: Math.random() * 0.4 + 0.1,
          type: Math.random() > 0.85 ? 'petal' : Math.random() > 0.6 ? 'sparkle' : 'dust',
          opacity: Math.random() * 0.4 + 0.1
        });
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let animationFrame: number;
    
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const scrollV = currentScrollRef.current;
      
      particles.forEach(p => {
        // base upward movement + parallax from scroll
        p.y -= p.speed * (1 + scrollV * 3);
        if (p.type === 'petal') {
          p.x += Math.sin(p.y * 0.01) * 0.5; // gentle sway
        }

        if (p.y < -20) {
          p.y = canvas.height + 20;
          p.x = Math.random() * canvas.width;
        }
        
        ctx.beginPath();
        if (p.type === 'petal') {
          ctx.fillStyle = `rgba(255, 182, 193, ${p.opacity})`;
          ctx.ellipse(p.x, p.y, p.radius * 2.5, p.radius * 1.2, Math.PI / 4 + Math.sin(p.y * 0.02), 0, Math.PI * 2);
        } else if (p.type === 'sparkle') {
          ctx.fillStyle = `rgba(255, 230, 200, ${p.opacity * 1.5})`; // brighter sparkles
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.shadowBlur = 10;
          ctx.shadowColor = "rgba(255, 230, 200, 0.8)";
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity * 0.4})`;
          ctx.arc(p.x, p.y, p.radius * 0.7, 0, Math.PI * 2);
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      });

      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-[45] opacity-80 mix-blend-screen"
    />
  );
}
