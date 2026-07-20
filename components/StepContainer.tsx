"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface StepContainerProps {
  children: ReactNode;
  stepKey: string | number;
}

const variants = {
  enter: {
    opacity: 0,
    y: 28,
    scale: 0.97,
    filter: "blur(6px)",
  },
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -22,
    scale: 0.98,
    filter: "blur(4px)",
    transition: {
      duration: 0.35,
      ease: [0.4, 0, 1, 1],
    },
  },
};

/**
 * Full-viewport slide used inside <AnimatePresence mode="wait">.
 * Each screen of the experience is wrapped in one of these so the whole
 * flow feels like flipping through a single beautifully bound invitation.
 */
export default function StepContainer({ children, stepKey }: StepContainerProps) {
  return (
    <motion.div
      key={stepKey}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-24 sm:px-6"
    >
      {children}
    </motion.div>
  );
}
