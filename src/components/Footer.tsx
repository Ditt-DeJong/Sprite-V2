"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const SocialIcon = ({ name, href }: { name: string; href: string }) => {
  const icons: Record<string, ReactNode> = {
    Instagram: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
    Twitter: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    YouTube: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
      </svg>
    ),
    TikTok: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.94a8.17 8.17 0 0 0 4.78 1.52V7.01a4.85 4.85 0 0 1-1.01-.32z" />
      </svg>
    ),
  };

  return (
    <a
      href={href}
      aria-label={name}
      className="w-10 h-10 rounded-full border border-brand-white/10 flex items-center justify-center text-brand-white/40 hover:border-brand-lime hover:text-brand-lime hover:bg-brand-lime/5 transition-all duration-300"
    >
      {icons[name]}
    </a>
  );
};

const CURRENT_YEAR = 2025;

export default function Footer() {
  const navLinks = [
    { label: "Navigation", items: ["Home", "About", "Find Us", "Contact"] },
    { label: "Products", items: ["Original", "Zero Sugar", "Lemon+", "Tropical Mix"] },
    { label: "Company", items: ["Our Story", "Sustainability", "Press", "Careers"] },
  ];

  const socials = ["Instagram", "Twitter", "YouTube", "TikTok"];
  const footerLinks: Record<string, string> = {
    Home: "#home", About: "#about", "Find Us": "#find-us", Contact: "#contact",
    Original: "#flavors-showcase", "Zero Sugar": "#flavors-showcase",
    "Lemon+": "#flavors-showcase", "Tropical Mix": "#flavors-showcase",
    "Our Story": "#story", Sustainability: "#flavors",
    Press: "#contact", Careers: "#contact",
  };

  return (
    <footer
      id="contact"
      className="w-full bg-brand-dark text-brand-white relative z-20 select-none overflow-hidden"
    >
      {/* Top stripe marquee */}
      <div className="w-full bg-brand-lime/10 border-y border-brand-lime/10 py-3 overflow-hidden">
        <motion.div
          className="flex shrink-0 gap-12 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          style={{ willChange: "transform" }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="font-sans text-[0.6rem] font-black italic tracking-[0.3em] uppercase text-brand-lime whitespace-nowrap">
              OBEY YOUR THIRST™
              <span className="mx-8 opacity-30">·</span>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 flex flex-col gap-14">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column (wider) */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="flex items-baseline">
              <span className="font-sans font-black italic tracking-tighter text-5xl text-brand-white uppercase">
                Sprite
              </span>
              <span className="text-brand-lime font-black text-sm ml-1">®</span>
            </div>
            <p className="font-sans text-xs font-black tracking-[0.2em] text-brand-lime uppercase">
              Obey Your Thirst.™
            </p>
            <p className="font-sans text-xs font-semibold text-brand-white/30 leading-relaxed max-w-xs">
              The world&apos;s most refreshing lemon-lime beverage since 1961. No stories. No fluff. Just taste.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 mt-2">
              {socials.map((s) => (
                <SocialIcon key={s} name={s} href={`#${s.toLowerCase()}`} />
              ))}
            </div>
          </div>

          {/* Nav Columns */}
          {navLinks.map((col) => (
            <div key={col.label} className="flex flex-col gap-4">
              <h4 className="font-sans text-[0.6rem] font-black uppercase tracking-[0.3em] text-brand-white/30">
                {col.label}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.items.map((item) => (
                  <li key={item}>
                    <a
                      href={footerLinks[item] ?? "#"}
                      className="font-sans text-sm font-semibold text-brand-white/50 hover:text-brand-lime transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold tracking-wider text-brand-white/20">
          <p>© {CURRENT_YEAR} The Coca-Cola Company. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-brand-white/50 transition-colors duration-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-brand-white/50 transition-colors duration-300">Terms of Use</a>
            <a href="#cookies" className="hover:text-brand-white/50 transition-colors duration-300">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
