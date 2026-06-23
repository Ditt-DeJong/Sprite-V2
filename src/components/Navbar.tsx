"use client";

import { motion, AnimatePresence, Variants } from "motion/react";
import { useState } from "react";

const navItems = [
  { name: "HOME", href: "#home" },
  { name: "ABOUT", href: "#about" },
  { name: "FLAVORS", href: "#flavors" },
  { name: "FIND US", href: "#find-us" },
  { name: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Fullscreen overlay container variants
  const menuVariants: Variants = {
    closed: {
      y: "-100%",
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1] as const,
        delay: 0.2,
      },
    },
    opened: {
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1] as const,
      },
    },
  };

  // Staggered links list variants
  const navListVariants: Variants = {
    closed: {},
    opened: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.3,
      },
    },
  };

  // Individual link text container variants
  const navItemVariants: Variants = {
    closed: {
      y: 80,
      opacity: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    opened: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.215, 0.61, 0.355, 1] as const,
      },
    },
  };

  return (
    <>
      {/* Header Bar */}
      <header className="fixed top-0 left-0 w-full z-[999] px-6 py-4 md:px-12 md:py-6 flex items-center justify-between pointer-events-none select-none">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-brand-white px-5 py-2 rounded-full border border-brand-dark/10 shadow-[0_4px_12px_rgba(0,0,0,0.05)] flex items-center pointer-events-auto cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="font-sans font-black italic tracking-tighter text-2xl text-brand-lime">
            Sprite
          </span>
          <span className="w-1.5 h-1.5 bg-brand-lime rounded-full ml-1 animate-pulse"></span>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onClick={toggleMenu}
          aria-label="Toggle Menu"
          id="nav-menu-button"
          className={`p-4 rounded-full border shadow-[0_4px_20px_rgba(10,46,26,0.15)] flex items-center justify-center pointer-events-auto cursor-pointer group transition-all duration-300 ${
            isOpen 
              ? "bg-brand-white border-brand-white text-brand-dark hover:bg-brand-lime" 
              : "bg-brand-dark border-brand-white/10 text-brand-white hover:bg-brand-dark/95"
          }`}
        >
          <div className="w-6 h-4 relative flex flex-col justify-between items-center">
            <span
              className={`w-6 h-[2px] transition-all duration-300 transform ${
                isOpen 
                  ? "rotate-45 translate-y-[7px] bg-brand-dark" 
                  : "bg-brand-white"
              } group-hover:bg-brand-lime`}
            />
            <span
              className={`w-6 h-[2px] transition-all duration-300 transform ${
                isOpen 
                  ? "opacity-0 scale-0 bg-brand-dark" 
                  : "bg-brand-white"
              } group-hover:bg-brand-lime`}
            />
            <span
              className={`w-6 h-[2px] transition-all duration-300 transform ${
                isOpen 
                  ? "-rotate-45 -translate-y-[7px] bg-brand-dark" 
                  : "bg-brand-white"
              } group-hover:bg-brand-lime`}
            />
          </div>
        </motion.button>
      </header>

      {/* Fullscreen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="opened"
            exit="closed"
            className="fixed inset-0 w-full h-screen z-[998] bg-brand-dark flex flex-col justify-between px-6 py-24 md:px-24 md:py-32"
          >
            {/* Nav List */}
            <motion.nav
              variants={navListVariants}
              className="flex flex-col items-start w-full mt-8 border-t border-brand-white/10"
            >
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  variants={navItemVariants}
                  className="w-full border-b border-brand-white/10 flex items-center justify-between py-2 group/row"
                >
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="group relative inline-block font-sans font-black italic tracking-tighter text-5xl md:text-8xl text-brand-white hover:text-brand-lime transition-colors duration-500 uppercase pr-4"
                  >
                    {/* Character slide up effect */}
                    <span className="relative z-10 pointer-events-none flex overflow-hidden pr-4">
                      {item.name.split("").map((char, charIdx) => (
                        <span
                          key={charIdx}
                          className="inline-block transition-transform duration-500 ease-out group-hover:-translate-y-full"
                          style={{ transitionDelay: `${charIdx * 20}ms` }}
                        >
                          {char === " " ? "\u00A0" : char}
                        </span>
                      ))}
                    </span>
                    {/* Hover Overlay character slide up */}
                    <span className="absolute inset-0 z-20 pointer-events-none flex overflow-hidden text-brand-lime pr-4">
                      {item.name.split("").map((char, charIdx) => (
                        <span
                          key={charIdx}
                          className="inline-block translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0"
                          style={{ transitionDelay: `${charIdx * 20}ms` }}
                        >
                          {char === " " ? "\u00A0" : char}
                        </span>
                      ))}
                    </span>
                  </a>
                </motion.div>
              ))}
            </motion.nav>

            {/* Bottom Row */}
            <div className="border-t border-brand-white/10 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex items-center gap-6"
              >
                {["Instagram", "Twitter", "YouTube", "TikTok"].map((social) => (
                  <a
                    key={social}
                    href={`#${social.toLowerCase()}`}
                    className="font-sans text-sm font-semibold tracking-wider text-brand-white/50 hover:text-brand-lime transition-colors duration-300"
                  >
                    {social}
                  </a>
                ))}
              </motion.div>

              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                href="mailto:hello@sprite.com"
                className="font-sans text-sm md:text-base font-bold text-brand-lime/80 hover:text-brand-lime transition-colors duration-300"
              >
                hello@sprite.com
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
