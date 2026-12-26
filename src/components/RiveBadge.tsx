"use client";

import { useRive } from "@rive-app/react-canvas";

interface RiveBadgeProps {
  src?: string;
  label?: string;
}

/**
 * Optional Rive micro-animation slot. Falls back cleanly to a static vector dot
 * when no .riv file is supplied.
 */
export function RiveBadge({ src, label = "3D LIVE" }: RiveBadgeProps) {
  const { RiveComponent } = useRive(
    src ? { src, autoplay: true } : { autoplay: false }
  );

  if (!src) {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-ink/70">
        <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
        {label}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5" aria-label={label}>
      <span className="h-4 w-4">
        <RiveComponent />
      </span>
    </span>
  );
}
