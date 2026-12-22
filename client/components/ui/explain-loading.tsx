"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const MESSAGES = [
  "Detecting cultural reference…",
  "Tracing origin & context…",
  "Mapping local analogy…",
  "Calibrating explanation…",
];

export function ExplainLoading() {
  const [msgIndex, setMsgIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Generating cultural explanation"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#000a14]/85 px-4 backdrop-blur-md"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="w-full max-w-sm rounded-[var(--radius-md)] border border-[var(--border-card)] bg-panel p-8"
      >
        <div className="flex flex-col items-center">
          {/* Concentric Camera-Lens Reticle */}
          <div className="relative mb-7 flex h-28 w-28 items-center justify-center">
            {/* Outer subtle ring */}
            <div className="absolute inset-0 rounded-full border border-[var(--border-card)]" />
            {/* Middle ring */}
            <div className="absolute inset-3 rounded-full border border-[color-mix(in_srgb,var(--accent)_24%,transparent)]" />

            {/* Rotating cyan aperture arc */}
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeLinecap="square"
                strokeDasharray="64 212"
              />
            </motion.svg>

            {/* Counter-rotating inner aperture arc */}
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)]"
              animate={shouldReduceMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="var(--accent)"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeDasharray="36 228"
              />
            </motion.svg>

            {/* Center lens focal point */}
            <div className="relative flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-cyan)] bg-surface-elevated">
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { opacity: [0.45, 1, 0.45], scale: [0.9, 1.1, 0.9] }
                }
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-2 w-2 rounded-[2px] bg-accent"
              />
            </div>
          </div>

          {/* Status Message */}
          <div className="h-7 w-full text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={msgIndex}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className="font-display text-base font-medium text-foreground"
              >
                {MESSAGES[msgIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Flat Progress Sweep */}
          <div className="relative mt-5 h-1.5 w-full overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-surface-elevated">
            <motion.div
              initial={{ left: "-35%" }}
              animate={shouldReduceMotion ? { left: "30%" } : { left: "100%" }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute top-0 bottom-0 w-1/3 bg-accent"
            />
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs font-medium text-ink-muted">
          <span>CultureLens</span>
          <span>Decoding context</span>
        </div>
      </motion.div>
    </div>
  );
}
