"use client";

import dynamic from "next/dynamic";
import { memo } from "react";

interface RiveBadgeProps {
  src?: string;
  label?: string;
}

const DynamicRiveCanvas = dynamic(
  async () => {
    const { useRive } = await import("@rive-app/react-canvas");
    return function RiveCanvas({ src }: { src: string }) {
      const { RiveComponent } = useRive({ src, autoplay: true });
      return <RiveComponent />;
    };
  },
  { ssr: false }
);

export const RiveBadge = memo(function RiveBadge({
  src,
  label = "3D LIVE",
}: RiveBadgeProps) {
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
        <DynamicRiveCanvas src={src} />
      </span>
    </span>
  );
});
