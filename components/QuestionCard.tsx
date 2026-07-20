"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface QuestionCardProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export default function QuestionCard({
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}: QuestionCardProps) {
  return (
    <motion.div
      className={`card-glass shadow-glow relative w-full max-w-md rounded-[28px] px-7 py-10 sm:px-10 sm:py-12 ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* corner shimmer accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
        <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-rose/20 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-orchid/20 blur-3xl" />
      </div>

      <div className="relative flex flex-col items-center text-center">
        {eyebrow && (
          <span className="mb-3 font-body text-xs font-medium uppercase tracking-[0.25em] text-rose-soft/80">
            {eyebrow}
          </span>
        )}
        <h1 className="text-glow font-display text-[2rem] font-semibold italic leading-tight text-cream sm:text-[2.4rem]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-xs font-body text-[15px] font-light leading-relaxed text-white/60 sm:text-base">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8 w-full">{children}</div>}
      </div>
    </motion.div>
  );
}
