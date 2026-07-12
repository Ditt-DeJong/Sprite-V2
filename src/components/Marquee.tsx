"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

const WORDS = [
  "CRISP",
  "BOLD",
  "REFRESHING",
  "UNCOMPROMISING",
  "PURE",
  "ICE COLD",
  "LEGENDARY",
  "ZERO LIMITS",
];

const TICKER_ROW = [...WORDS, ...WORDS, ...WORDS];

function MarqueeRow({
  direction = "left",
  speed = 40,
}: {
  direction?: "left" | "right";
  speed?: number;
}) {
  return (
    <div className="relative flex overflow-hidden w-full select-none">
      {/* Edge fades */}
      <div className="absolute left-0 top-0 h-full w-20 z-10 bg-gradient-to-r from-brand-lime to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-20 z-10 bg-gradient-to-l from-brand-lime to-transparent pointer-events-none" />

      <motion.div
        className="flex shrink-0 gap-8 items-center pr-8"
        animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{
          repeat: Infinity,
          duration: speed,
          ease: "linear",
        }}
        style={{ willChange: "transform" }}
      >
        {[...TICKER_ROW, ...TICKER_ROW].map((word, i) => (
          <span
            key={i}
            className="font-sans font-black italic tracking-tighter text-5xl md:text-7xl uppercase text-brand-dark whitespace-nowrap leading-none"
          >
            {word}
            <span className="inline-block mx-6 text-brand-dark/30 text-4xl">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle parallax tilt dengan spring agar tidak kaku
  const rawSkewX = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const skewX = useSpring(rawSkewX, { stiffness: 60, damping: 20, restDelta: 0.001 });

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-brand-lime py-10 md:py-14 overflow-hidden z-20"
      aria-label="Brand marquee"
    >
      {/* Decorative noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <motion.div style={{ skewX, willChange: "transform" }} className="flex flex-col gap-6 relative z-10">
        <MarqueeRow direction="left" speed={35} />
        <MarqueeRow direction="right" speed={45} />
      </motion.div>
    </section>
  );
}
