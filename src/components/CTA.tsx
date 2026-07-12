"use client";

import { useRef, useEffect } from "react";
import { motion } from "motion/react";
import MagneticButton from "./MagneticButton";

interface Bubble {
  x: number;
  y: number;
  radius: number;
  speed: number;
  wobbleSpeed: number;
  wobbleRange: number;
  angle: number;
  opacity: number;
}

export default function CTA() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let bubbles: Bubble[] = [];
    let animationId: number;
    let isVisible = true;

    const resizeCanvas = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    const handleVisibility = () => {
      isVisible = document.visibilityState === "visible";
    };

    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("visibilitychange", handleVisibility);
    resizeCanvas();

    // Initialize some bubbles
    const initBubbles = () => {
      const count = 40;
      bubbles = [];
      for (let i = 0; i < count; i++) {
        bubbles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: 2 + Math.random() * 8,
          speed: 0.5 + Math.random() * 1.5,
          wobbleSpeed: 0.01 + Math.random() * 0.02,
          wobbleRange: 1 + Math.random() * 4,
          angle: Math.random() * Math.PI * 2,
          opacity: 0.1 + Math.random() * 0.4,
        });
      }
    };

    initBubbles();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (!isVisible) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw and update bubbles
      bubbles.forEach((b) => {
        b.y -= b.speed;
        b.angle += b.wobbleSpeed;
        b.x += Math.sin(b.angle) * 0.3;

        if (b.y < -20) {
          b.y = canvas.height + 20;
          b.x = Math.random() * canvas.width;
          b.speed = 0.5 + Math.random() * 1.5;
        }

        ctx.save();
        ctx.globalAlpha = b.opacity;

        const grad = ctx.createRadialGradient(
          b.x - b.radius * 0.3,
          b.y - b.radius * 0.3,
          b.radius * 0.1,
          b.x,
          b.y,
          b.radius
        );
        grad.addColorStop(0, "rgba(232, 248, 255, 0.9)");
        grad.addColorStop(0.4, "rgba(0, 204, 68, 0.1)");
        grad.addColorStop(1, "rgba(0, 204, 68, 0.35)");

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.strokeStyle = "rgba(0, 204, 68, 0.45)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.restore();
      });
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibility);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cta-section"
      className="relative w-full py-32 md:py-48 px-6 md:px-12 bg-brand-white flex flex-col justify-center items-center overflow-hidden z-20"
    >
      {/* CO2 Bubbles Background Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Subtle top indicator */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-12 h-12 rounded-full border border-brand-lime flex items-center justify-center mb-8 animate-bounce"
        >
          <span className="text-brand-lime text-xl font-bold">↓</span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.215, 0.61, 0.355, 1] as const }}
          style={{ willChange: "transform, opacity" }}
          className="font-sans font-black italic tracking-tighter text-4xl md:text-7xl lg:text-8xl text-brand-dark uppercase leading-none mb-12 select-none"
        >
          THE WORLD'S MOST<br />REFRESHING DECISION<span className="text-brand-lime">.</span>
        </motion.h2>

        {/* Magnetic CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative"
        >
          <MagneticButton
            id="grab-sprite-cta-btn"
            className="bg-brand-dark hover:bg-brand-dark/95 text-brand-lime px-12 py-6 rounded-full text-xl shadow-[0_15px_40px_rgba(10,46,26,0.18)] group border border-brand-lime/10"
            onClick={() => window.open("https://www.sprite.com", "_blank")}
          >
            <span className="flex items-center gap-3">
              Grab a Sprite
              <motion.span
                className="inline-block"
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
