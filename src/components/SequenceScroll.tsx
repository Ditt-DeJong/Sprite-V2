"use client";

import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import MagneticButton from "./MagneticButton";

interface SequenceScrollProps {
  images: HTMLImageElement[];
}

export default function SequenceScroll({ images }: SequenceScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeFrame, setActiveFrame] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring for the progress bar
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Transform functions for text overlays
  // Phase 1: 0% scroll (BORN TO REFRESH) -> Fades out around 18%
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.22], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.15, 0.22], [0, 0, -60]);

  // Phase 2: 30% scroll (Crisp. Clear. Unstoppable.) -> Fades in at 25%, out at 45%
  const opacity2 = useTransform(scrollYProgress, [0.22, 0.28, 0.42, 0.48], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.22, 0.28, 0.42, 0.48], [60, 0, 0, -60]);

  // Phase 3: 60% scroll (Every sip, a burst of life.) -> Fades in at 52%, out at 72%
  const opacity3 = useTransform(scrollYProgress, [0.48, 0.55, 0.7, 0.76], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.48, 0.55, 0.7, 0.76], [60, 0, 0, -60]);

  // Phase 4: 90% scroll (Ready to feel alive?) -> Fades in at 80%
  const opacity4 = useTransform(scrollYProgress, [0.78, 0.85, 0.95, 1], [0, 1, 1, 1]);
  const y4 = useTransform(scrollYProgress, [0.78, 0.85], [60, 0]);

  // Resize handler & draw logic
  useEffect(() => {
    if (images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let rafId: number | null = null;
    let pendingFrame = 0;

    const renderFrame = (index: number) => {
      const img = images[index];
      if (!img) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.naturalWidth || img.width;
      const imgHeight = img.naturalHeight || img.height;

      const imgRatio = imgWidth / imgHeight;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > canvasRatio) {
        drawWidth = canvasHeight * imgRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
      } else {
        drawHeight = canvasWidth / imgRatio;
        offsetY = (canvasHeight - drawHeight) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Throttle draws to one per rAF tick
    const scheduleRender = (index: number) => {
      pendingFrame = index;
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        renderFrame(pendingFrame);
      });
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const currentVal = scrollYProgress.get();
      const frameIdx = Math.min(images.length - 1, Math.floor(currentVal * images.length));
      renderFrame(frameIdx);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const frameIdx = Math.min(images.length - 1, Math.floor(latest * images.length));
      setActiveFrame(frameIdx);
      scheduleRender(frameIdx);
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      unsubscribe();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [images, scrollYProgress]);

  return (
    <section ref={containerRef} className="relative w-full h-[400vh] bg-brand-white" id="home">
      {/* Sticky viewport container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute left-0 top-0 w-[3px] bg-brand-lime rounded-full z-50 origin-top"
          style={{ height: "100%", scaleY: smoothProgress }}
        />

        {/* Canvas elements */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block bg-brand-white pointer-events-none"
          style={{ willChange: "contents" }}
        />

        {/* Text Overlays - using mix-blend-difference for Awwwards contrast on light/dark elements */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-6 md:px-24">
          
          {/* Overlay 1: 0% scroll (Centered) */}
          <motion.div
            style={{ opacity: opacity1, y: y1, willChange: "transform, opacity" }}
            className="flex flex-col items-center text-center relative z-10"
          >
            <h1 className="font-sans font-black italic tracking-tighter text-6xl md:text-9xl text-brand-dark leading-none uppercase drop-shadow-sm">
              BORN TO REFRESH<span className="text-brand-lime">.</span>
            </h1>
            <div className="w-32 md:w-64 h-[3px] bg-brand-lime mt-5 rounded-full" />
            <p className="font-sans text-lg md:text-2xl font-bold tracking-tight text-brand-dark/70 mt-6">
              Pure lemon-lime. Zero compromise.
            </p>
          </motion.div>

          {/* Overlay 2: 30% scroll (Left Aligned) */}
          <motion.div
            style={{ opacity: opacity2, y: y2, willChange: "transform, opacity" }}
            className="absolute left-6 md:left-24 max-w-xl flex flex-col items-start border-l-4 border-brand-lime pl-6"
          >
            <h2 className="font-sans font-black italic tracking-tight text-5xl md:text-7xl text-brand-dark leading-none uppercase drop-shadow-sm">
              CRISP. CLEAR.<br />UNSTOPPABLE.
            </h2>
            <p className="font-sans text-base md:text-lg font-black text-brand-lime mt-4 tracking-widest uppercase">
              Thirst has met its absolute match.
            </p>
          </motion.div>

          {/* Overlay 3: 60% scroll (Right Aligned) */}
          <motion.div
            style={{ opacity: opacity3, y: y3, willChange: "transform, opacity" }}
            className="absolute right-6 md:right-24 max-w-xl flex flex-col items-end text-right border-r-4 border-brand-lime pr-6"
          >
            <h2 className="font-sans font-black italic tracking-tight text-5xl md:text-7xl text-brand-dark leading-none uppercase drop-shadow-sm">
              EVERY SIP,<br />A BURST OF LIFE.
            </h2>
            <p className="font-sans text-base md:text-lg font-black text-brand-lime mt-4 tracking-widest uppercase">
              Explosive lemon-lime taste in every drop.
            </p>
          </motion.div>

          {/* Overlay 4: 90% scroll (Centered CTA) */}
          <motion.div
            style={{ opacity: opacity4, y: y4, willChange: "transform, opacity" }}
            className="flex flex-col items-center text-center px-4"
          >
            <h2 className="font-sans font-black italic tracking-tighter text-5xl md:text-8xl text-brand-dark leading-none uppercase mb-8">
              READY TO FEEL ALIVE?
            </h2>
            <MagneticButton
              id="grab-sprite-hero-btn"
              className="bg-brand-dark hover:bg-brand-dark/95 text-brand-lime px-10 py-5 rounded-full text-lg md:text-xl shadow-[0_8px_30px_rgba(10,46,26,0.15)] group pointer-events-auto border border-brand-lime/10"
              onClick={() => {
                const element = document.getElementById("cta-section");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              <span className="flex items-center gap-2">
                Grab a Sprite
                <motion.span
                  className="inline-block"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </span>
            </MagneticButton>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
