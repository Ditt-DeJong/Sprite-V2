"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Quote {
  text: string;
  author: string;
}

const quotes: Quote[] = [
  {
    text: "The first sip is a shockwave of cold lemon-lime. It's like waking up in a glacier.",
    author: "Marcus K., Creator",
  },
  {
    text: "No stories. No marketing fluff. Just that raw, crisp taste that cuts through everything.",
    author: "Elena R., Athlete",
  },
  {
    text: "In a world full of over-complicated energy drinks, Sprite remains the ultimate refresh.",
    author: "David L., Designer",
  },
  {
    text: "Obey your thirst isn't just a tagline. It's a way of living with zero compromise.",
    author: "Sarah T., Journalist",
  },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  rotation: number;
  rotationSpeed: number;
  type: "circle" | "segment";
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);

  const goNext = () => setActiveIndex((prev) => (prev + 1) % quotes.length);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + quotes.length) % quotes.length);

  // Autoplay interval
  useEffect(() => {
    const timer = setInterval(goNext, 4500);
    return () => clearInterval(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Spawn a burst of particles from the center
  const triggerBurst = (width: number, height: number) => {
    const colors = ["#00CC44", "#CCFF00", "#FFFB00", "#E8F8FF"];
    const count = 45;
    const newParticles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 8;
      
      newParticles.push({
        x: width / 2,
        y: height / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 3 + Math.random() * 12,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1.0,
        decay: 0.01 + Math.random() * 0.015,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
        type: Math.random() > 0.4 ? "circle" : "segment",
      });
    }

    particlesRef.current = [...particlesRef.current, ...newParticles];
  };

  // Canvas loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener("resize", handleResize);
    handleResize();

    // Trigger initial burst
    triggerBurst(canvas.width, canvas.height);

    const updateAndDraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Randomly spawn gentle ambient bubbles rising
      if (Math.random() < 0.1 && particlesRef.current.length < 80) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: canvas.height + 20,
          vx: (Math.random() - 0.5) * 0.8,
          vy: -1 - Math.random() * 2,
          radius: 2 + Math.random() * 6,
          color: Math.random() > 0.5 ? "#00CC44" : "#E8F8FF",
          alpha: 0.1 + Math.random() * 0.4,
          decay: 0.001 + Math.random() * 0.003,
          rotation: 0,
          rotationSpeed: 0,
          type: "circle",
        });
      }

      particlesRef.current = particlesRef.current.filter((p) => {
        // Move
        p.x += p.vx;
        p.y += p.vy;
        
        // Slow down explosion particles (friction)
        if (p.decay > 0.005) {
          p.vx *= 0.96;
          p.vy *= 0.96;
        }

        p.rotation += p.rotationSpeed;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.x < -50 || p.x > canvas.width + 50 || p.y < -50) {
          return false;
        }

        // Draw
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        ctx.fillStyle = p.color;

        if (p.type === "segment") {
          // Draw a stylized citrus wedge shape
          ctx.beginPath();
          ctx.arc(0, 0, p.radius, 0, Math.PI / 3);
          ctx.lineTo(0, 0);
          ctx.closePath();
          ctx.fill();

          // Draw wedge border line
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          // Circle / Bubble
          ctx.beginPath();
          ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
          ctx.fill();

          // Subtle bubble highlight
          ctx.fillStyle = "#ffffff";
          ctx.globalAlpha = p.alpha * 0.5;
          ctx.beginPath();
          ctx.arc(-p.radius * 0.3, -p.radius * 0.3, p.radius * 0.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
        return true;
      });

      animationId = requestAnimationFrame(updateAndDraw);
    };

    updateAndDraw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Trigger burst when the active index changes
  const prevIndex = useRef(activeIndex);
  useEffect(() => {
    if (prevIndex.current !== activeIndex) {
      const canvas = canvasRef.current;
      if (canvas) {
        triggerBurst(canvas.width, canvas.height);
      }
      prevIndex.current = activeIndex;
    }
  }, [activeIndex]);

  return (
    <section
      id="testimonials"
      className="relative w-full h-screen bg-brand-dark flex flex-col justify-center items-center overflow-hidden z-20 select-none"
    >
      {/* Dynamic Background Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Quote Display Container */}
      <div className="relative z-10 w-full flex justify-center items-center px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -15 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] as const }}
            className="max-w-4xl flex flex-col items-center"
          >
            <blockquote className="font-sans font-black italic tracking-tighter text-3xl md:text-5xl lg:text-6xl text-brand-white leading-tight uppercase">
              &ldquo;{quotes[activeIndex].text}&rdquo;
            </blockquote>
            {/* Author + Avatar */}
            <div className="flex items-center gap-4 mt-8">
              {/* Avatar monogram */}
              <div className="w-12 h-12 rounded-full bg-brand-lime flex items-center justify-center flex-shrink-0 shadow-[0_0_0_3px_rgba(0,204,68,0.2)]">
                <span className="font-sans font-black italic text-base text-brand-dark leading-none">
                  {getInitials(quotes[activeIndex].author)}
                </span>
              </div>
              <cite className="font-sans text-xs md:text-sm font-black tracking-[0.25em] text-brand-lime uppercase not-italic text-left">
                {quotes[activeIndex].author}
              </cite>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Counter Footer */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        {/* Counter */}
        <div className="font-sans text-xs font-black tracking-widest text-brand-white/40 uppercase">
          <span className="text-brand-white">0{activeIndex + 1}</span> / 0{quotes.length}
        </div>

        {/* Dots + Arrows row */}
        <div className="flex items-center gap-4">
          {/* Prev */}
          <button
            id="testimonials-prev-btn"
            onClick={goPrev}
            aria-label="Previous quote"
            className="w-9 h-9 rounded-full border border-brand-white/10 flex items-center justify-center text-brand-white/40 hover:border-brand-lime hover:text-brand-lime transition-all duration-300 cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Visual Progress Dots */}
          <div className="flex gap-2.5">
            {quotes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-[3px] rounded-full transition-all duration-500 cursor-pointer ${
                  idx === activeIndex ? "w-8 bg-brand-lime" : "w-2.5 bg-brand-white/20"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Next */}
          <button
            id="testimonials-next-btn"
            onClick={goNext}
            aria-label="Next quote"
            className="w-9 h-9 rounded-full border border-brand-white/10 flex items-center justify-center text-brand-white/40 hover:border-brand-lime hover:text-brand-lime transition-all duration-300 cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
