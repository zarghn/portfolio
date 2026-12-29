interface HeroPlaceholderProps {
  visible: boolean;
}

export function HeroPlaceholder({ visible }: HeroPlaceholderProps) {
  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-0 z-20 flex flex-col justify-between bg-[#13110F] px-7 py-6 text-[#F5F1E8] transition-opacity duration-500 ease-out ${
        visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-[#F5F1E8]/60">
        <span>REEL 01 // ZQ-2026</span>
        <span>35MM ARCHIVE</span>
      </div>

      <div className="mx-auto flex flex-col items-center text-center">
        <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#F5F1E8]/65">
          Four Worlds, One Mind
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl">
          ZAHRA QORBANY
        </h1>
        <div className="mt-5 h-[2px] w-36 overflow-hidden rounded-full bg-[#F5F1E8]/15">
          <div className="h-full w-1/2 animate-pulse bg-[#C8211B]" />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-[#F5F1E8]/50">
        <span>INITIALIZING 3D STAGE</span>
        <span>WEBGL2</span>
      </div>
    </div>
  );
}
