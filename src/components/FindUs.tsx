"use client";

import { motion } from "motion/react";

const retailers = [
  {
    id: "supermarket",
    name: "SUPERMARKET",
    description: "Find Sprite in the chilled drinks aisle at all major chains.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 8h4l6 20h20l4-14H14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="20" cy="36" r="3" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="34" cy="36" r="3" stroke="currentColor" strokeWidth="2.5"/>
      </svg>
    ),
  },
  {
    id: "convenience",
    name: "CONVENIENCE STORE",
    description: "Grab an ice-cold can 24/7 — we're always around the corner.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="20" width="36" height="22" rx="2" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M14 20V14a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M18 42V30h12v12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M6 20h36" stroke="currentColor" strokeWidth="2.5"/>
      </svg>
    ),
  },
  {
    id: "restaurant",
    name: "RESTAURANTS",
    description: "The go-to pairing for meals worldwide. Ask for it by name.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 6v36M16 10c0 6 4 10 4 14H12c0-4 4-8 4-14z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M32 6v8c0 4-3 6-3 10h6c0-4-3-6-3-10V6z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "vending",
    name: "VENDING MACHINES",
    description: "Cold. Instant. Anywhere. The most efficient refreshment delivery system ever.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="4" width="28" height="40" rx="3" stroke="currentColor" strokeWidth="2.5"/>
        <rect x="14" y="8" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
        <circle cx="24" cy="36" r="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M18 30h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "online",
    name: "ONLINE DELIVERY",
    description: "Order a case straight to your door. The fridge stays full, always.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 20l16-12 16 12v20H8V20z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M18 42V30h12v12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M24 8v-4M14 12L10 8M34 12l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "stadium",
    name: "STADIUMS & EVENTS",
    description: "Because great moments deserve the world's greatest refresh.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="24" cy="28" rx="18" ry="12" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M6 28V16M42 28V16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M6 16c0-6 8-10 18-10s18 4 18 10" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M14 28l2-8h16l2 8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const cities = [
  "NEW YORK", "TOKYO", "LONDON", "SYDNEY", "JAKARTA",
  "PARIS", "DUBAI", "TORONTO", "BERLIN", "NAIROBI",
  "SAO PAULO", "SEOUL", "MUMBAI", "AMSTERDAM", "CAIRO",
  "MEXICO CITY", "BANGKOK", "SINGAPORE", "CAPE TOWN", "BUENOS AIRES",
];

const CityTicker = ({ direction = "left" }: { direction?: "left" | "right" }) => {
  const row = [...cities, ...cities, ...cities];
  return (
    <div className="relative overflow-hidden flex w-full">
      <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none" />
      <motion.div
        className="flex items-center shrink-0 gap-10 pr-10"
        animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
        style={{ willChange: "transform" }}
      >
        {[...row, ...row].map((city, i) => (
          <span
            key={i}
            className="font-sans text-[0.6rem] md:text-xs font-black tracking-[0.3em] uppercase text-brand-white/25 whitespace-nowrap"
          >
            {city}
            <span className="ml-10 text-brand-lime">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.6, ease: [0.215, 0.61, 0.355, 1] as const },
  }),
};

const hoverProps = {
  y: -6,
  scale: 1.02,
  transition: { duration: 0.3, ease: [0.215, 0.61, 0.355, 1] as const },
};

export default function FindUs() {
  return (
    <section
      id="find-us"
      className="relative w-full bg-brand-dark py-24 md:py-40 px-6 md:px-12 z-20 overflow-hidden"
    >
      {/* BG Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,204,68,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,204,68,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Ambient radial */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-lime/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-xs font-black uppercase tracking-[0.25em] text-brand-lime bg-brand-lime/10 px-4 py-2 rounded-full inline-block mb-6"
          >
            Availability
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className="font-sans font-black italic tracking-tighter text-4xl md:text-7xl text-brand-white uppercase leading-none"
          >
            WHEREVER
            <span className="text-brand-lime">.</span>
            <br />
            YOU ARE
            <span className="text-brand-lime">.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-sans text-sm md:text-base font-semibold text-brand-white/40 mt-5 max-w-md leading-relaxed"
          >
            Sprite is available in over 190 countries across every major retail format. No excuses for thirst.
          </motion.p>
        </div>

        {/* Retailer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {retailers.map((r, i) => (
            <motion.div
              key={r.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              whileHover={hoverProps}
              className="group border border-brand-white/5 rounded-3xl p-7 flex flex-col gap-4 bg-brand-white/[0.03] hover:bg-brand-white/[0.06] hover:border-brand-lime/20 transition-colors duration-300 cursor-pointer"
              style={{ willChange: "transform" }}
            >
              <div className="text-brand-lime group-hover:scale-110 transition-transform duration-300 origin-left">
                {r.icon}
              </div>
              <div>
                <h3 className="font-sans font-black italic tracking-tight text-lg md:text-xl text-brand-white uppercase leading-tight mb-1.5">
                  {r.name}
                </h3>
                <p className="font-sans text-xs md:text-sm font-semibold text-brand-white/40 leading-relaxed">
                  {r.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* City Ticker */}
        <div className="border-t border-brand-white/5 pt-12 flex flex-col gap-4">
          <p className="font-sans text-[0.6rem] font-black tracking-[0.3em] uppercase text-brand-white/20 text-center mb-2">
            190+ Countries & Counting
          </p>
          <CityTicker direction="left" />
          <CityTicker direction="right" />
        </div>
      </div>
    </section>
  );
}
