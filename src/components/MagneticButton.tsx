"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  id?: string;
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  id,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Calculate distance from center, apply scaling factor for pull strength
    const x = (clientX - centerX) * 0.35;
    const y = (clientY - centerY) * 0.35;

    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      onClick={onClick}
      id={id}
      className={`relative inline-flex items-center justify-center font-sans font-extrabold italic tracking-tight overflow-hidden transition-transform duration-100 cursor-pointer ${className}`}
    >
      {/* Liquid-like hover fill effect */}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
