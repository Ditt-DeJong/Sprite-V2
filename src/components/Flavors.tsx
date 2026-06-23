"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Flavor {
  id: string;
  name: string;
  tagline: string;
  description: string;
  calories: string;
  sugar: string;
  caffeine: string;
  accentColor: string;
  accentText: string;
  bgClass: string;
  badge: string;
  emoji: string;
  highlights: string[];
}

const flavors: Flavor[] = [
  {
    id: "original",
    name: "ORIGINAL",
    tagline: "The one that started it all.",
    description:
      "The classic lemon-lime formula that's been cutting through noise since 1961. Crisp, ice-cold, and absolutely unapologetic. Nothing artificial. Nothing extra. Just pure.",
    calories: "140",
    sugar: "38g",
    caffeine: "0mg",
    accentColor: "#00cc44",
    accentText: "#0a2e1a",
    bgClass: "bg-brand-lime",
    badge: "CLASSIC",
    emoji: "🍋",
    highlights: ["100% Natural Flavors", "Zero Artificial Colors", "Ice Cold Formula"],
  },
  {
    id: "zero",
    name: "ZERO SUGAR",
    tagline: "All the punch. Zero compromise.",
    description:
      "Same legendary lemon-lime taste. Zero grams of sugar. Sprite Zero refuses to negotiate — you get the full experience, and your body thanks you for it.",
    calories: "0",
    sugar: "0g",
    caffeine: "0mg",
    accentColor: "#e8f8ff",
    accentText: "#0a2e1a",
    bgClass: "bg-brand-cyan",
    badge: "ZERO SUGAR",
    emoji: "⚡",
    highlights: ["Zero Calories", "Zero Sugar", "Same Bold Taste"],
  },
  {
    id: "lemon-plus",
    name: "LEMON+",
    tagline: "Squeezed harder. Hits different.",
    description:
      "Extra lemon. Extra intensity. For those who thought the original wasn't bold enough — we heard you. Sprite Lemon+ cranks up the citrus to an entirely new level.",
    calories: "130",
    sugar: "34g",
    caffeine: "0mg",
    accentColor: "#FFFB00",
    accentText: "#0a2e1a",
    bgClass: "bg-yellow-300",
    badge: "INTENSE",
    emoji: "🍊",
    highlights: ["2× Lemon Extract", "Super Citrus Kick", "Bold & Sour"],
  },
  {
    id: "tropical",
    name: "TROPICAL MIX",
    tagline: "Where the heat meets the beat.",
    description:
      "A limited-edition celebration of tropical lemon-lime, infused with exotic fruit notes. Cool enough for paradise. Bold enough for reality.",
    calories: "150",
    sugar: "40g",
    caffeine: "0mg",
    accentColor: "#ff6b35",
    accentText: "#ffffff",
    bgClass: "bg-orange-400",
    badge: "LIMITED",
    emoji: "🌴",
    highlights: ["Tropical Fruit Blend", "Limited Edition", "Festival Ready"],
  },
];

const tabVariants = {
  inactive: { opacity: 0.5, y: 0 },
  active: { opacity: 1, y: 0 },
};

export default function Flavors() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const current = flavors[active];

  return (
    <section
      ref={sectionRef}
      id="flavors-showcase"
      className="relative w-full bg-brand-dark py-24 md:py-40 px-6 md:px-12 z-20 overflow-hidden"
    >
      {/* Ambient BG glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 80% 50%, ${current.accentColor}18, transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans text-xs font-black uppercase tracking-[0.25em] text-brand-lime bg-brand-lime/10 px-4 py-2 rounded-full inline-block"
            >
              The Lineup
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
              className="font-sans font-black italic tracking-tighter text-4xl md:text-7xl text-brand-white mt-5 uppercase leading-none"
            >
              PICK YOUR<span className="text-brand-lime">.</span>
              <br />
              POISON
              <span className="text-brand-lime">.</span>
            </motion.h2>
          </div>
          <p className="font-sans text-sm font-semibold text-brand-white/40 max-w-xs leading-relaxed">
            Four expressions of the same relentless spirit. Each one built for a different kind of thirst.
          </p>
        </div>

        {/* Tab Pills */}
        <div className="flex flex-wrap gap-3 mb-12">
          {flavors.map((f, i) => (
            <button
              key={f.id}
              id={`flavor-tab-${f.id}`}
              onClick={() => setActive(i)}
              className={`relative font-sans text-xs md:text-sm font-black uppercase tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                active === i
                  ? "text-brand-dark shadow-[0_4px_20px_rgba(0,204,68,0.25)]"
                  : "text-brand-white/40 border border-brand-white/10 hover:border-brand-white/30 hover:text-brand-white/70"
              }`}
              style={active === i ? { backgroundColor: current.accentColor } : {}}
            >
              {f.name}
              {active === i && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: current.accentColor }}
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <span className="relative z-10">{f.name}</span>
            </button>
          ))}
        </div>

        {/* Content Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.215, 0.61, 0.355, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
          >
            {/* Left: Visual Card */}
            <div
              className={`${current.bgClass} rounded-3xl h-72 md:h-[480px] relative overflow-hidden flex items-center justify-center shadow-[0_30px_80px_rgba(0,0,0,0.3)]`}
            >
              {/* Badge */}
              <div className="absolute top-6 left-6">
                <span
                  className="font-sans text-[0.6rem] font-black tracking-[0.3em] uppercase px-3 py-1.5 rounded-full"
                  style={{
                    backgroundColor: "rgba(0,0,0,0.2)",
                    color: current.accentText === "#ffffff" ? "#ffffff" : "#0a2e1a",
                  }}
                >
                  {current.badge}
                </span>
              </div>

              {/* Giant emoji as placeholder visual */}
              <motion.div
                initial={{ scale: 0.7, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                className="text-[10rem] md:text-[14rem] leading-none select-none drop-shadow-2xl"
              >
                {current.emoji}
              </motion.div>

              {/* Noise overlay */}
              <div
                className="absolute inset-0 opacity-[0.06] pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Shine sweep */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Right: Info */}
            <div className="flex flex-col gap-6">
              <div>
                <h3
                  className="font-sans font-black italic tracking-tighter text-3xl md:text-5xl uppercase leading-none mb-3"
                  style={{ color: current.accentColor }}
                >
                  {current.name}
                </h3>
                <p className="font-sans text-sm md:text-base font-black text-brand-white/40 uppercase tracking-widest mb-4">
                  {current.tagline}
                </p>
                <p className="font-sans text-sm md:text-base font-semibold text-brand-white/70 leading-relaxed max-w-md">
                  {current.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="flex flex-col gap-2">
                {current.highlights.map((h, i) => (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: current.accentColor }}
                    />
                    <span className="font-sans text-xs font-black uppercase tracking-widest text-brand-white/60">
                      {h}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Nutrition Pills */}
              <div className="flex flex-wrap gap-3 pt-2">
                {[
                  { label: "Calories", value: current.calories },
                  { label: "Sugar", value: current.sugar },
                  { label: "Caffeine", value: current.caffeine },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center border border-brand-white/10 rounded-2xl px-5 py-3 gap-1"
                  >
                    <span
                      className="font-sans font-black italic tracking-tighter text-2xl leading-none"
                      style={{ color: current.accentColor }}
                    >
                      {stat.value}
                    </span>
                    <span className="font-sans text-[0.6rem] font-black uppercase tracking-[0.2em] text-brand-white/30">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
