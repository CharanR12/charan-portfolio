"use client";

import { motion } from "motion/react";

// Re-mounts on every navigation → curtain reveal between pages.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 z-[90] bg-[#ece8e1] pointer-events-none"
        initial={{ clipPath: "inset(0 0 0% 0)" }}
        animate={{ clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
      />
      {children}
    </>
  );
}
