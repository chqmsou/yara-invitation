"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  step: number; // 0-indexed current step
  total: number; // total number of steps
}

/**
 * Signature element: a "heartbeat thread" that fills as the story of the
 * evening is written — a small glowing heart travels along a pulse line,
 * echoing a heart-rate monitor rather than a generic loading bar.
 */
export default function ProgressBar({ step, total }: ProgressBarProps) {
  const progress = total <= 1 ? 1 : step / (total - 1);
  const percent = Math.min(100, Math.max(0, progress * 100));

  return (
    <div className="fixed top-0 left-0 right-0 z-30 px-5 pt-5 sm:px-8 sm:pt-6">
      <div className="mx-auto flex max-w-md items-center gap-3">
        <div className="relative h-[3px] flex-1 overflow-visible rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-rose via-orchid to-rose"
            initial={false}
            animate={{ width: `${percent}%` }}
            transition={{ type: "spring", stiffness: 90, damping: 18 }}
          />
          <motion.div
            className="absolute top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center"
            initial={false}
            animate={{ left: `calc(${percent}% - 8px)` }}
            transition={{ type: "spring", stiffness: 90, damping: 18 }}
          >
            <motion.span
              className="block h-2.5 w-2.5 rounded-full bg-rose-soft shadow-glow"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
        <span className="font-body text-[11px] tracking-widest text-white/40">
          {step + 1}/{total}
        </span>
      </div>
    </div>
  );
}
