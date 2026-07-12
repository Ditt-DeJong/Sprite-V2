"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import MagneticButton from "./MagneticButton";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2500);
      return;
    }

    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1200)); // Simulated delay
    setStatus("success");
  };

  return (
    <section
      id="newsletter"
      className="relative w-full bg-brand-dark py-24 md:py-40 px-6 md:px-12 overflow-hidden z-20"
    >
      {/* Animated lime pulse ring */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ willChange: "transform" }}>
        <motion.div
          animate={{ scale: [1, 1.8, 1], opacity: [0.08, 0, 0.08] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", repeatDelay: 0 }}
          className="w-[600px] h-[600px] rounded-full border border-brand-lime"
          style={{ willChange: "transform, opacity" }}
        />
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.05, 0, 0.05] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1, repeatDelay: 0 }}
          className="absolute inset-0 rounded-full border border-brand-lime"
          style={{ willChange: "transform, opacity" }}
        />
      </div>

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-sans text-xs font-black uppercase tracking-[0.25em] text-brand-lime bg-brand-lime/10 px-4 py-2 rounded-full inline-block mb-8"
        >
          Stay In The Loop
        </motion.span>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          style={{ willChange: "transform, opacity" }}
          className="font-sans font-black italic tracking-tighter text-4xl md:text-7xl text-brand-white uppercase leading-none mb-5"
        >
          STAY COLD<span className="text-brand-lime">.</span>
          <br />
          STAY SHARP
          <span className="text-brand-lime">.</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-sans text-sm md:text-base font-semibold text-brand-white/40 leading-relaxed mb-12 max-w-md mx-auto"
        >
          New drops. Limited editions. Exclusive collabs. No spam — just the good stuff, delivered straight to you.
        </motion.p>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 w-full max-w-lg mx-auto"
          noValidate
        >
          <div className="relative flex-1">
            <input
              ref={inputRef}
              id="newsletter-email-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              disabled={status === "loading" || status === "success"}
              className={`w-full font-sans text-sm font-semibold bg-brand-white/5 border rounded-full px-6 py-4 text-brand-white placeholder:text-brand-white/20 focus:outline-none transition-all duration-300 ${
                status === "error"
                  ? "border-red-500/60 focus:border-red-500 shadow-[0_0_0_3px_rgba(239,68,68,0.1)]"
                  : "border-brand-white/10 focus:border-brand-lime focus:shadow-[0_0_0_3px_rgba(0,204,68,0.15)]"
              }`}
            />
          </div>

          <MagneticButton
            id="newsletter-submit-btn"
            className={`flex-shrink-0 font-sans font-black text-sm uppercase tracking-widest px-7 py-4 rounded-full transition-all duration-300 ${
              status === "success"
                ? "bg-brand-lime text-brand-dark cursor-default"
                : "bg-brand-lime text-brand-dark hover:bg-brand-white hover:text-brand-dark shadow-[0_8px_30px_rgba(0,204,68,0.25)]"
            }`}
          >
            <AnimatePresence mode="wait">
              {status === "loading" ? (
                <motion.span
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    className="inline-block w-4 h-4 border-2 border-brand-dark/30 border-t-brand-dark rounded-full"
                  />
                  Sending
                </motion.span>
              ) : status === "success" ? (
                <motion.span
                  key="success"
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  ✓ You&apos;re In
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Subscribe
                </motion.span>
              )}
            </AnimatePresence>
          </MagneticButton>
        </motion.form>

        {/* Validation / status messages */}
        <AnimatePresence>
          {status === "error" && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="font-sans text-xs font-bold text-red-400 mt-4"
            >
              Please enter a valid email address.
            </motion.p>
          )}
          {status === "success" && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="font-sans text-xs font-bold text-brand-lime/70 mt-4 tracking-wide"
            >
              Welcome to the cold side. 🧊
            </motion.p>
          )}
        </AnimatePresence>

        {/* Fine print */}
        <p className="font-sans text-[0.6rem] font-semibold text-brand-white/15 mt-8 tracking-wider uppercase">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
