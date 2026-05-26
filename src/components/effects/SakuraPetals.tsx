"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
}

export function SakuraPetals({ count = 25 }: { count?: number }) {
  const petals = useMemo<Petal[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 12 + Math.random() * 18,
      size: 8 + Math.random() * 14,
      opacity: 0.3 + Math.random() * 0.5,
    }));
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="sakura-petal absolute rounded-full"
          style={{
            left: `${petal.left}%`,
            width: petal.size,
            height: petal.size * 0.6,
            background: `radial-gradient(ellipse, #ffb7c5 0%, #ff8fab 50%, transparent 70%)`,
            opacity: petal.opacity,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
          }}
          initial={{ y: "-10vh" }}
        />
      ))}
    </div>
  );
}
