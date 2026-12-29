"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { HeroPlaceholder } from "./HeroPlaceholder";

const PortfolioStage = dynamic(
  () => import("./PortfolioStage").then((mod) => mod.PortfolioStage),
  { ssr: false }
);

export function PortfolioShell() {
  const [stageReady, setStageReady] = useState(false);

  const handleStageReady = useCallback(() => {
    setStageReady(true);
  }, []);

  return (
    <>
      <HeroPlaceholder visible={!stageReady} />
      <PortfolioStage onReady={handleStageReady} />
    </>
  );
}
