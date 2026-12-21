"use client";

import { useEffect, useState } from "react";
import { Film } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

interface RenderLoaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

const TOTAL_FRAMES = 120;

export function RenderLoader({ onComplete, reducedMotion }: RenderLoaderProps) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      const id = window.setTimeout(() => {
        onComplete();
      }, 120);
      return () => window.clearTimeout(id);
    }

    let rafId = 0;
    const duration = 1280; // Crisp render feel without dragging
    const start = performance.now();

    const tick = (now: number) => {
      const raw = Math.min(1, (now - start) / duration);
      // Slight stepped easing reminiscent of a video render queue
      const eased =
        raw < 0.35
          ? raw * 1.15
          : raw < 0.65
            ? 0.4025 + (raw - 0.35) * 0.72
            : 0.6185 + ((raw - 0.65) / 0.35) * 0.3815;
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.setTimeout(() => {
          onComplete();
        }, 420);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  const currentFrame = String(
    Math.min(TOTAL_FRAMES, Math.max(1, Math.round((progress / 100) * TOTAL_FRAMES)))
  ).padStart(4, "0");

  const handleSkip = () => {
    setProgress(100);
    setExiting(true);
    window.setTimeout(onComplete, 180);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0d0204] px-6 transition-all duration-500 ${
        exiting ? "pointer-events-none opacity-0 scale-[1.03]" : "opacity-100 scale-100"
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      {/* Subtle crimson radial bloom */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(168, 10, 22, 0.24) 0%, rgba(13, 2, 4, 0) 62%)",
        }}
      />

      <div className="liquid-glass-pill relative z-10 w-full max-w-md rounded-3xl p-5 sm:p-6">
        {/* Top bar */}
        <div className="mb-4 flex items-center justify-between border-b border-[#f5f0ec]/10 pb-3">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#f5f0ec]/80 sm:text-[11px]">
            <Film className="h-3.5 w-3.5 text-[#ff293b]" />
            <span>
              {progress >= 100 ? SITE_CONTENT.loader.readyLabel : SITE_CONTENT.loader.statusLabel}
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#f5f0ec]/60">
            {currentFrame} / {String(TOTAL_FRAMES).padStart(4, "0")}
          </span>
        </div>

        {/* File name & percentage */}
        <div className="mb-2.5 flex items-baseline justify-between gap-3">
          <p className="truncate font-mono text-xs text-[#f5f0ec] sm:text-sm">
            {SITE_CONTENT.loader.filename}
          </p>
          <span className="shrink-0 font-display-cinema text-3xl text-[#f5f0ec] sm:text-4xl">
            {progress}%
          </span>
        </div>

        {/* Render bar track */}
        <div className="relative h-2.5 w-full overflow-hidden border border-[#f5f0ec]/15 bg-[#090102]">
          <div
            className="h-full transition-[width] duration-75"
            style={{
              width: `${progress}%`,
              background:
                "linear-gradient(90deg, #5e050d 0%, #c81020 58%, #ff3b4c 100%)",
              boxShadow: "0 0 18px rgba(255, 41, 59, 0.55)",
            }}
          />
          {/* Tiny playhead marker */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-[#f5f0ec]"
            style={{ left: `calc(${progress}% - 1px)` }}
          />
        </div>

        {/* Spec strip + skip */}
        <div className="mt-3.5 flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.12em] text-[#c9bbb5]/70">
          <span className="truncate">{SITE_CONTENT.loader.spec}</span>
          <button
            type="button"
            onClick={handleSkip}
            className="shrink-0 text-[#f5f0ec]/70 underline-offset-4 transition-colors hover:text-[#ff293b] hover:underline"
          >
            {SITE_CONTENT.loader.skipLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
