"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface HeartBurstProps {
  onComplete?: () => void;
}

function MiniHeart({ delay, angle, distance }: { delay: number; angle: number; distance: number }) {
  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance;
  return (
    <motion.span
      className="absolute left-1/2 top-1/2 text-2xl"
      initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
      animate={{ x, y, opacity: [0, 1, 0], scale: [0.4, 1.1, 0.8] }}
      transition={{ duration: 1.4, delay, ease: "easeOut" }}
    >
      ❤️
    </motion.span>
  );
}

export default function HeartBurst({ onComplete }: HeartBurstProps) {
  const minis = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        angle: (i / 14) * Math.PI * 2,
        distance: 90 + Math.random() * 90,
        delay: Math.random() * 0.25,
      })),
    []
  );

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onAnimationComplete={() => {}}
    >
      <motion.div
        className="absolute inset-0 bg-midnight/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
      <div className="relative">
        <motion.div
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: [0.3, 1.3, 1], opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => {
            setTimeout(() => onComplete?.(), 900);
          }}
          className="text-glow font-display text-8xl"
        >
          ❤️
        </motion.div>
        {minis.map((m, i) => (
          <MiniHeart key={i} angle={m.angle} distance={m.distance} delay={m.delay} />
        ))}
      </div>
    </motion.div>
  );
}
