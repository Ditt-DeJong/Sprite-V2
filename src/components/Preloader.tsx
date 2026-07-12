"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface PreloaderProps {
  progress: number;
  isLoading: boolean;
}

export default function Preloader({ progress, isLoading }: PreloaderProps) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      // Small delay to let the user see the 100% full state before dissolving
      const timer = setTimeout(() => {
        setShow(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!show) return null;

  // Exact bottle path coordinates
  const bottlePath = "M 42,20 L 58,20 L 58,35 C 58,35 55,40 55,60 L 55,90 C 55,100 75,120 75,140 L 75,250 C 75,270 70,280 50,280 C 30,280 25,270 25,250 L 25,140 C 25,120 45,100 45,90 L 45,60 C 45,40 42,35 42,35 Z";

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isLoading ? 1 : 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] bg-brand-white flex flex-col items-center justify-center select-none"
      id="preloader-container"
    >
      <div className="relative flex flex-col items-center">
        {/* SVG Bottle Silhouette & Fill */}
        <div className="w-32 h-96 relative mb-6">
          <svg
            viewBox="0 0 100 300"
            className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,204,68,0.15)]"
          >
            {/* Define the clipping mask using the bottle outline */}
            <defs>
              <clipPath id="bottle-mask">
                <path d={bottlePath} />
              </clipPath>
            </defs>

            {/* Base Background shape (light grey/lime glow) */}
            <path
              d={bottlePath}
              className="fill-brand-cyan/20 stroke-brand-lime/10"
              strokeWidth="2"
            />

            {/* Liquid overlay filled from the bottom */}
            <g clipPath="url(#bottle-mask)">
              <motion.rect
                x="0"
                y="0"
                width="100"
                height="300"
                fill="#00CC44"
                initial={{ y: 300 }}
                animate={{ y: 300 - (progress / 100) * 260 }} // liquid height scales to bottle body
                transition={{ type: "spring", stiffness: 40, damping: 15 }}
              />

              {/* Rising CO2 bubbles — posisi statis (deterministik) agar tidak hydration mismatch */}
              <svg x="0" y="0" width="100" height="300">
                {Array.from({ length: 12 }).map((_, i) => (
                  <circle
                    key={i}
                    cx={20 + i * 5}
                    cy={270 - i * 20}
                    r={1 + (i % 3)}
                    fill="#ffffff"
                    opacity={progress > i * 8 ? 0.6 : 0}
                    className="animate-pulse"
                  />
                ))}
              </svg>
            </g>

            {/* Sharp outer outline of the bottle */}
            <path
              d={bottlePath}
              fill="none"
              stroke="#00CC44"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Counter UI */}
        <div className="text-center font-sans">
          <motion.div
            key={progress}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl font-extrabold text-brand-dark tracking-tight"
          >
            {progress}%
          </motion.div>
          <div className="text-xs uppercase tracking-[0.2em] text-brand-dark/50 mt-2 font-semibold">
            Chilling the Bottle...
          </div>
        </div>
      </div>
    </motion.div>
  );
}
