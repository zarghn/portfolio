"use client";

import { useRef, useCallback } from "react";
import { SCENE_CONFIG } from "@/lib/sceneConfig";
import { computeScrollBeats, expDamp } from "@/lib/choreography";

export interface ChoreographyState {
  lid: number;
  emerge: number;
}

export function useScrollChoreography() {
  const stateRef = useRef<ChoreographyState>({ lid: 0, emerge: 0 });

  const step = useCallback((aboutProgress: number, dt: number): ChoreographyState => {
    const s = stateRef.current;
    const { lidTarget, emergeTarget } = computeScrollBeats(aboutProgress, s.lid);
    s.lid = expDamp(s.lid, lidTarget, SCENE_CONFIG.choreography.lidDamping, dt);
    s.emerge = expDamp(s.emerge, emergeTarget, SCENE_CONFIG.choreography.emergeDamping, dt);
    return { lid: s.lid, emerge: s.emerge };
  }, []);

  return { step, stateRef };
}
