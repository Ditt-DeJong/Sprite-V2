"use client";

import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import { useRef } from "react";

interface CharProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  isPunctuation?: boolean;
}

function Char({ children, progress, range, isPunctuation = false }: CharProps) {
  const opacity = useTransform(progress, range, [0.15, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block ${isPunctuation ? "text-brand-lime font-black" : ""}`}
    >
      {children}
    </motion.span>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Triggers reveal starting when the section enters the bottom of the viewport
    // and finishing when the section reaches the center of the viewport
    offset: ["start 0.85", "start 0.35"],
  });

  const text = "Sprite has been cutting through the noise since 1961. Not with stories. With taste.";

  // Split into words, and track character indices
  const words = text.split(" ");
  
  // Calculate total characters (excluding spaces for counting range, but we will add spaces back)
  let charCounter = 0;
  const totalChars = text.replace(/\s/g, "").length;

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative min-h-[80vh] w-full flex items-center justify-center bg-brand-white py-24 px-6 md:px-12 z-20"
    >
      <div className="max-w-5xl mx-auto">
        <p className="font-sans font-extrabold italic tracking-tight text-3xl md:text-6xl text-brand-dark leading-tight md:leading-snug select-none flex flex-wrap gap-x-[0.25em] gap-y-[0.1em]">
          {words.map((word, wordIdx) => {
            const wordChars = word.split("");
            return (
              <span key={wordIdx} className="inline-flex whitespace-nowrap">
                {wordChars.map((char, charIdx) => {
                  const start = charCounter / totalChars;
                  const end = Math.min(1, start + 0.1);
                  charCounter++;

                  const isPunct = char === "." || char === ",";

                  return (
                    <Char
                      key={charIdx}
                      progress={scrollYProgress}
                      range={[start, end]}
                      isPunctuation={isPunct}
                    >
                      {char}
                    </Char>
                  );
                })}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
