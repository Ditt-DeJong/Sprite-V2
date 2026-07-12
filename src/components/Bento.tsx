"use client";

import { motion, Variants } from "motion/react";
import Image from "next/image";

const hoverTransition = { duration: 0.35, ease: [0.215, 0.61, 0.355, 1] as const };
const hoverProps = { y: -8, scale: 1.015, transition: hoverTransition };
const cardStyle = { willChange: "transform" as const };

export default function Bento() {
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.7,
        ease: [0.215, 0.61, 0.355, 1] as const,
      },
    }),
  };

  const vp = { once: true, margin: "-80px" as const };

  return (
    <section
      id="flavors"
      className="w-full bg-brand-white py-24 px-6 md:px-12 md:py-32 z-20 relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-left">
          <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-brand-lime bg-brand-lime/10 px-4 py-2 rounded-full">
            The Sprite Formula
          </span>
          <h2 className="font-sans font-black italic tracking-tighter text-4xl md:text-7xl text-brand-dark mt-6 uppercase leading-none">
            UNCOMPROMISING BY DESIGN<span className="text-brand-lime">.</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[300px]">

          {/* Card 1: Ingredients (Col Span 2) */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            whileHover={hoverProps}
            className="md:col-span-2 bg-brand-lime rounded-3xl p-8 md:p-12 flex flex-col justify-between shadow-[0_15px_30px_rgba(0,204,68,0.1)] relative overflow-hidden group cursor-pointer"
            style={cardStyle}
          >
            <div className="absolute right-0 top-0 w-64 h-64 bg-brand-white/10 rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-transform duration-700" />
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-dark/50">
                01 / INGREDIENTS
              </span>
              <h3 className="font-sans font-black italic tracking-tight text-3xl md:text-5xl text-brand-white mt-4 uppercase leading-none">
                100% NATURAL<br />LEMON-LIME FLAVORS
              </h3>
            </div>
            <p className="font-sans text-sm md:text-lg font-bold text-brand-white/90 max-w-xl">
              Crisp water, clean carbonation, and the legendary blend of real lemon and lime essence. No artificial colors. No nonsense.
            </p>
          </motion.div>

          {/* Card 2: Occasions */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            whileHover={hoverProps}
            className="bg-brand-white border border-brand-dark/10 rounded-3xl p-8 flex flex-col justify-between shadow-[0_15px_30px_rgba(0,0,0,0.02)] cursor-pointer group"
            style={cardStyle}
          >
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-lime">
                02 / OCCASIONS
              </span>
              <h3 className="font-sans font-black italic tracking-tight text-2xl md:text-3xl text-brand-dark mt-4 uppercase leading-none">
                BORN FOR<br />THE HEAT
              </h3>
            </div>
            <p className="font-sans text-xs md:text-sm font-semibold text-brand-dark/60 leading-relaxed">
              Post-workout, mid-afternoon slumps, or late-night sessions. Whenever you need to cut through the noise.
            </p>
          </motion.div>

          {/* Card 3: Limited Edition (Row Span 2) */}
          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            whileHover={hoverProps}
            className="md:row-span-2 bg-brand-dark rounded-3xl relative overflow-hidden shadow-[0_20px_40px_rgba(10,46,26,0.15)] flex flex-col justify-end p-8 md:p-10 cursor-pointer group min-h-[300px]"
            style={cardStyle}
          >
            <div className="absolute inset-0 z-0">
              <Image
                src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600"
                alt="Sprite Condensation macro close up"
                fill
                className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent z-10" />
            </div>
            <div className="relative z-20">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-lime">
                03 / LIMITED EDITION
              </span>
              <h3 className="font-sans font-black italic tracking-tight text-2xl md:text-4xl text-brand-white mt-4 mb-2 uppercase leading-none">
                CHILL EXTRA<br />HARD
              </h3>
              <p className="font-sans text-xs md:text-sm font-semibold text-brand-white/80 leading-relaxed mt-4">
                Special collections featuring ice-cold designs and exclusive citrus twists. Available for a limited run.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Sustainability */}
          <motion.div
            custom={3}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            whileHover={hoverProps}
            className="bg-brand-lime rounded-3xl p-8 flex flex-col justify-between shadow-[0_15px_30px_rgba(0,204,68,0.1)] cursor-pointer group relative overflow-hidden"
            style={cardStyle}
          >
            <div className="absolute right-0 top-0 w-32 h-32 bg-brand-white/10 rounded-full blur-2xl pointer-events-none" />
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-dark/50">
                04 / SUSTAINABILITY
              </span>
              <h3 className="font-sans font-black italic tracking-tight text-2xl md:text-3xl text-brand-white mt-4 uppercase leading-none">
                100%<br />RECYCLABLE
              </h3>
            </div>
            <p className="font-sans text-xs md:text-sm font-bold text-brand-white/90 leading-relaxed">
              Our bottles are designed to be remade. We are committed to a world where every Sprite bottle finds a second life.
            </p>
          </motion.div>

          {/* Card 5: Global Reach */}
          <motion.div
            custom={4}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            whileHover={hoverProps}
            className="bg-brand-white border border-brand-dark/10 rounded-3xl p-8 flex flex-col justify-between shadow-[0_15px_30px_rgba(0,0,0,0.02)] cursor-pointer group"
            style={cardStyle}
          >
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-lime">
                05 / GLOBAL REACH
              </span>
              <h3 className="font-sans font-black italic tracking-tight text-2xl md:text-3xl text-brand-dark mt-4 uppercase leading-none">
                REFRESHING 190+<br />COUNTRIES
              </h3>
            </div>
            <p className="font-sans text-xs md:text-sm font-semibold text-brand-dark/60 leading-relaxed">
              From Tokyo to Toronto, the signature crisp bite of Sprite is recognized as the ultimate language of refresh.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
