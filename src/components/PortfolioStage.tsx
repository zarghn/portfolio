"use client";

import { memo, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

interface PortfolioStageProps {
  onReady?: () => void;
}

export const PortfolioStage = memo(function PortfolioStage({ onReady }: PortfolioStageProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [shouldMountStage, setShouldMountStage] = useState(false);

  // Defer mounting the heavy WebGL experience until after the first meaningful paint.
  useEffect(() => {
    let cancelled = false;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        if (!cancelled) setShouldMountStage(true);
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  // Pause WebGL rendering whenever the canvas host is off-screen or the tab is hidden.
  useEffect(() => {
    if (!shouldMountStage) return;
    const el = containerRef.current;
    if (!el) return;

    let inViewport = true;
    const notify = () => {
      const visible = inViewport && !document.hidden;
      iframeRef.current?.contentWindow?.postMessage(
        { type: "zq:visibility", visible },
        window.location.origin
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
        notify();
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", notify);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", notify);
    };
  }, [shouldMountStage]);

  return (
    <motion.main
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 h-dvh w-screen overflow-hidden bg-[#13110F]"
    >
      {shouldMountStage && (
        <iframe
          ref={iframeRef}
          src="/experience.html"
          title="Zahra Qorbany — Four Worlds, One Mind"
          loading="eager"
          onLoad={onReady}
          className="block h-full w-full border-0"
          allow="autoplay; fullscreen; xr-spatial-tracking"
        />
      )}
    </motion.main>
  );
});
