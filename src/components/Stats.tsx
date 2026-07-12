"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "motion/react";
import { animate } from "motion";

interface StatItemProps {
  to: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

function StatItem({ to, suffix = "", prefix = "", label }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, to, {
        duration: 2.5,
        ease: [0.16, 1, 0.3, 1] as const,
        onUpdate: (value) => setCount(Math.floor(value)),
      });
      return () => controls.stop();
    }
  }, [to, isInView]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center" style={{ willChange: "contents" }}>
      <div className="font-sans font-black italic tracking-tighter text-6xl md:text-8xl text-brand-lime leading-none">
        {prefix}
        {count}
        {suffix}
      </div>
      <span className="w-8 h-1 bg-brand-white/10 my-4 rounded-full" />
      <p className="font-sans text-xs md:text-sm font-extrabold uppercase tracking-[0.2em] text-brand-white/60">
        {label}
      </p>
    </div>
  );
}

export default function Stats() {
  const statsData: StatItemProps[] = [
    { to: 1961, label: "Founded" },
    { to: 190, suffix: "+", label: "Countries" },
    { to: 500, suffix: "M+", label: "Bottles daily" },
    { to: 1, prefix: "#", label: "Lemon-lime soda globally" },
  ];

  return (
    <section
      id="stats"
      className="w-full bg-brand-dark py-24 px-6 md:px-12 md:py-32 z-20 relative overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-lime/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-16 gap-x-8">
          {statsData.map((stat, idx) => (
            <StatItem
              key={idx}
              to={stat.to}
              prefix={stat.prefix}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
