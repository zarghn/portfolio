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

  useEffect(() => {
    let cancelled = false;
    const raf = requestAnimationFrame(() => {
      if (!cancelled) setShouldMountStage(true);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onMsg = (ev: MessageEvent) => {
      if (ev.data && ev.data.type === "zq:loader-ready") {
        onReady?.();
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [onReady]);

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
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 h-dvh w-screen overflow-hidden bg-[#13110F]"
    >
      {shouldMountStage && (
        <iframe
          ref={iframeRef}
          src="/experience.html"
          title="ZQ"
          loading="eager"
          onLoad={onReady}
          className="block h-full w-full border-0"
          allow="autoplay; fullscreen; xr-spatial-tracking"
        />
      )}
    </motion.main>
  );
});
