"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

interface Particle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  hue: "rose" | "orchid" | "gold";
}

const COLORS: Record<Particle["hue"], string> = {
  rose: "#ff8fb3",
  orchid: "#c88bff",
  gold: "#f2c879",
};

function HeartGlyph({ color, size }: { color: string; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
    >
      <path d="M12 21s-7.2-4.6-10-9.3C.4 8.7 1.8 5 5.3 4.1 7.7 3.5 10 4.6 12 7c2-2.4 4.3-3.5 6.7-2.9C22.2 5 23.6 8.7 22 11.7 19.2 16.4 12 21 12 21z" />
    </svg>
  );
}

/**
 * Ambient floating hearts drifting upward across the whole viewport.
 * Purely decorative — sits behind all interactive content (z-0).
 */
export default function FloatingHearts({ count = 22 }: { count?: number }) {
  const particles: Particle[] = useMemo(() => {
    const hues: Particle["hue"][] = ["rose", "orchid", "gold"];
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 10 + Math.random() * 22,
      duration: 10 + Math.random() * 14,
      delay: Math.random() * 12,
      drift: (Math.random() - 0.5) * 120,
      opacity: 0.35 + Math.random() * 0.45,
      hue: hues[Math.floor(Math.random() * hues.length)],
    }));
  }, [count]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-[-10%] animate-float"
          style={
            {
              left: `${p.left}%`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              opacity: p.opacity,
              "--drift": `${p.drift}px`,
            } as React.CSSProperties
          }
        >
          <HeartGlyph color={COLORS[p.hue]} size={p.size} />
        </span>
      ))}

      {/* Ambient glow orbs, slow breathing motion */}
      <motion.div
        className="absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-yara-glow blur-3xl"
        animate={{ opacity: [0.5, 0.85, 0.5], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-10rem] right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-yara-glow blur-3xl"
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      />
    </div>
  );
}
