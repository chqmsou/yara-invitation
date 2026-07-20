"use client";

import { useState, useRef, type RefObject } from "react";
import { motion } from "framer-motion";

interface DodgeButtonProps {
  label?: string;
  boundsRef: RefObject<HTMLDivElement>;
}

/**
 * The "NO" button. It's technically clickable — it just never lets that
 * happen. Every approach (hover on desktop, tap on mobile) nudges it to a
 * fresh spot inside its parent bounds.
 */
export default function DodgeButton({
  label = "NO 😢",
  boundsRef,
}: DodgeButtonProps) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dodges, setDodges] = useState(0);
  const btnRef = useRef<HTMLButtonElement>(null);

  const dodge = () => {
    const bounds = boundsRef.current?.getBoundingClientRect();
    const btn = btnRef.current?.getBoundingClientRect();
    if (!bounds || !btn) return;

    const maxX = Math.max(0, bounds.width - btn.width);
    const maxY = Math.max(0, bounds.height - btn.height);

    const nextX = Math.random() * maxX - maxX / 2;
    const nextY = Math.random() * maxY - maxY / 2;

    setPos({ x: nextX, y: nextY });
    setDodges((d) => d + 1);
  };

  const teaseText =
    dodges === 0
      ? label
      : dodges < 3
      ? "Nice try 😏"
      : dodges < 6
      ? "Not happening 💅"
      : "It's a YES then ❤️";

  return (
    <motion.button
      ref={btnRef}
      type="button"
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 300, damping: 14 }}
      onMouseEnter={dodge}
      onTouchStart={(e) => {
        e.preventDefault();
        dodge();
      }}
      onClick={(e) => {
        e.preventDefault();
        dodge();
      }}
      whileTap={{ scale: 0.95 }}
      className="rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-4 font-body text-[15px] text-white/50 shadow-none"
    >
      {teaseText}
    </motion.button>
  );
}
