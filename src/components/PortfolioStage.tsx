"use client";

import { motion } from "motion/react";

export function PortfolioStage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 h-dvh w-screen overflow-hidden bg-[#13110F]"
    >
      <iframe
        src="/experience.html"
        title="Zahra Qorbany — Four Worlds, One Mind"
        className="h-full w-full border-0 block"
        allow="autoplay; fullscreen; xr-spatial-tracking"
      />
    </motion.main>
  );
}
