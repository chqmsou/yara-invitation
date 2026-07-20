"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "option" | "ghost";

interface AnimatedButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: ReactNode;
  variant?: Variant;
  selected?: boolean;
  fullWidth?: boolean;
  /** Layout for the icon/label wrapper — row for list items, column for grid cards */
  contentClassName?: string;
}

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-2xl font-body font-medium transition-colors duration-200 select-none disabled:opacity-40 disabled:cursor-not-allowed";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-rose via-rose-deep to-orchid text-white px-8 py-4 text-[15px] shadow-glow",
  outline:
    "border border-white/15 text-cream/90 px-8 py-4 text-[15px] bg-white/[0.03] hover:border-rose-soft/50",
  option:
    "border border-white/10 bg-white/[0.04] text-cream/90 px-5 py-4 text-[15px] hover:border-orchid/40 hover:bg-white/[0.07]",
  ghost: "text-white/50 px-6 py-3 text-sm hover:text-white/80",
};

const selectedClasses =
  "border-rose-soft/70 bg-gradient-to-r from-rose/20 to-orchid/20 text-white shadow-glow";

export default function AnimatedButton({
  children,
  variant = "primary",
  selected = false,
  fullWidth = false,
  className = "",
  contentClassName = "flex items-center justify-center gap-2",
  ...props
}: AnimatedButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`${base} ${variantClasses[variant]} ${
        selected ? selectedClasses : ""
      } ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {variant === "primary" && (
        <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer" />
        </span>
      )}
      <span className={`relative z-10 ${contentClassName}`}>{children}</span>
    </motion.button>
  );
}
