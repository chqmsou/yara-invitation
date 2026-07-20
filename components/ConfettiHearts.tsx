"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

/**
 * Fires a heart-shaped + classic confetti celebration once, on mount.
 * Used only on the final "Perfect ❤️" screen.
 */
export default function ConfettiHearts() {
  useEffect(() => {
    const heart = confetti.shapeFromText({ text: "❤️", scalar: 2 });

    const colors = ["#ff4d8d", "#a855f7", "#f2c879", "#ff8fb3"];

    const fire = () => {
      confetti({
        particleCount: 26,
        spread: 100,
        startVelocity: 38,
        scalar: 1.6,
        shapes: [heart],
        colors,
        origin: { y: 0.35, x: 0.5 },
        gravity: 0.7,
        ticks: 220,
      });
      confetti({
        particleCount: 40,
        spread: 130,
        startVelocity: 45,
        origin: { y: 0.6, x: 0.5 },
        colors,
        gravity: 0.9,
        ticks: 200,
      });
    };

    fire();
    const t1 = setTimeout(fire, 400);
    const t2 = setTimeout(fire, 900);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return null;
}
