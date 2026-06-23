"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";

interface Milestone {
  year: string;
  title: string;
  description: string;
  tag: string;
}

const milestones: Milestone[] = [
  {
    year: "1961",
    title: "THE BIRTH OF A LEGEND",
    description:
      "Sprite launches in the United States as a direct challenger to 7-Up. Armed with nothing but an undeniable lemon-lime formula, it was born ready.",
    tag: "LAUNCH",
  },
  {
    year: "1974",
    title: "OBEY YOUR THIRST",
    description:
      "The tagline that redefined a generation. ‘Obey Your Thirst’ wasn’t just marketing — it was a cultural declaration of authenticity over artifice.",
    tag: "CULTURAL MOMENT",
  },
  {
    year: "1994",
    title: "THE GLOBAL CONQUEST",
    description:
      "Sprite becomes the fastest-growing major soft drink brand globally, expanding to over 190 countries. The world is thirsty.",
    tag: "GLOBAL EXPANSION",
  },
  {
    year: "2009",
    title: "CONNECTED TO THE STREETS",
    description:
      "Sprite cements its bond with hip-hop culture — the genre of no-compromise authenticity — partnering with icons who live by the same credo.",
    tag: "CULTURE",
  },
  {
    year: "2023",
    title: "COOL IT DOWN",
    description:
      "A bold rebrand: new look, same soul. The iconic green bottle gets a modern redesign while preserving the formula that billions trust. Cool never goes out of style.",
    tag: "REBRAND",
  },
];

function MilestoneNode({ milestone, index }: { milestone: Milestone; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex items-start gap-0 w-full">
      {/* Left column */}
      <div
        className={`flex-1 flex ${isEven ? "justify-end pr-8 md:pr-16" : "justify-start pl-8 md:pl-16"} order-${isEven ? 1 : 3}`}
      >
        {isEven ? (
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className="max-w-xs text-right"
          >
            <span className="font-sans text-[0.65rem] font-black tracking-[0.3em] uppercase text-brand-lime bg-brand-lime/10 px-3 py-1 rounded-full inline-block mb-3">
              {milestone.tag}
            </span>
            <h3 className="font-sans font-black italic tracking-tighter text-xl md:text-2xl text-brand-dark uppercase leading-tight mb-2">
              {milestone.title}
            </h3>
            <p className="font-sans text-xs md:text-sm font-semibold text-brand-dark/60 leading-relaxed">
              {milestone.description}
            </p>
          </motion.div>
        ) : (
          // Empty on odd rows (left side)
          <div />
        )}
      </div>

      {/* Center: dot + vertical line */}
      <div className="relative flex flex-col items-center order-2 z-10">
        {/* Year badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1], delay: 0.1 }}
          className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-brand-lime bg-brand-white shadow-[0_0_0_6px_rgba(0,204,68,0.1)] flex items-center justify-center"
        >
          <span className="font-sans font-black italic tracking-tighter text-base md:text-lg text-brand-lime leading-none">
            {milestone.year}
          </span>
        </motion.div>
      </div>

      {/* Right column */}
      <div
        className={`flex-1 flex ${!isEven ? "justify-start pl-8 md:pl-16" : "justify-end pr-8 md:pr-16"} order-3`}
      >
        {!isEven ? (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className="max-w-xs text-left"
          >
            <span className="font-sans text-[0.65rem] font-black tracking-[0.3em] uppercase text-brand-lime bg-brand-lime/10 px-3 py-1 rounded-full inline-block mb-3">
              {milestone.tag}
            </span>
            <h3 className="font-sans font-black italic tracking-tighter text-xl md:text-2xl text-brand-dark uppercase leading-tight mb-2">
              {milestone.title}
            </h3>
            <p className="font-sans text-xs md:text-sm font-semibold text-brand-dark/60 leading-relaxed">
              {milestone.description}
            </p>
          </motion.div>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}

export default function Story() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.4"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative w-full bg-brand-white py-24 md:py-40 px-6 md:px-12 z-20 overflow-hidden"
    >
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#0a2e1a 1px, transparent 1px), linear-gradient(90deg, #0a2e1a 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 md:mb-28">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-sans text-xs font-black uppercase tracking-[0.25em] text-brand-lime bg-brand-lime/10 px-4 py-2 rounded-full inline-block"
          >
            Our Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.215, 0.61, 0.355, 1] }}
            className="font-sans font-black italic tracking-tighter text-4xl md:text-7xl text-brand-dark mt-5 uppercase leading-none"
          >
            OVER 60 YEARS OF<span className="text-brand-lime">.</span>
            <br />
            PURE AUDACITY
            <span className="text-brand-lime">.</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line background (track) */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-brand-dark/5" />

          {/* Animated progress line */}
          <div
            ref={lineRef}
            className="absolute left-1/2 top-0 -translate-x-1/2 w-[2px] bg-brand-lime origin-top overflow-hidden"
            style={{ height: "100%" }}
          >
            <motion.div
              className="w-full bg-brand-lime origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Milestones */}
          <div className="flex flex-col gap-16 md:gap-24 relative z-10">
            {milestones.map((m, i) => (
              <MilestoneNode key={m.year} milestone={m} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
