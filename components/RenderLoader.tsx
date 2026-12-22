"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_CONTENT } from "@/lib/content";
import { BrandLogo } from "@/components/BrandLogo";

interface RenderLoaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

const TOTAL_FRAMES = 120;
const EXIT_DURATION_MS = 620;

export function RenderLoader({ onComplete, reducedMotion }: RenderLoaderProps) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [exiting, setExiting] = useState(false);
  const [flyTransform, setFlyTransform] = useState<string | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const exitStartedRef = useRef(false);

  const beginExit = useCallback(() => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;

    // Measure exact flight vector from centered loader logo -> navbar logo slot
    const sourceEl = logoRef.current;
    const targetEl = document.getElementById("navbar-brand-logo");
    if (!reducedMotion && sourceEl && targetEl) {
      const src = sourceEl.getBoundingClientRect();
      const dst = targetEl.getBoundingClientRect();
      if (src.width > 0 && dst.width > 0) {
        const srcCx = src.left + src.width / 2;
        const srcCy = src.top + src.height / 2;
        const dstCx = dst.left + dst.width / 2;
        const dstCy = dst.top + dst.height / 2;
        const dx = dstCx - srcCx;
        const dy = dstCy - srcCy;
        const scale = dst.width / src.width;
        setFlyTransform(
          `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`
        );
      }
    }

    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 120 : EXIT_DURATION_MS);
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      const id = window.setTimeout(onComplete, 120);
      return () => window.clearTimeout(id);
    }

    let rafId = 0;
    const duration = 1280; // Crisp render feel without dragging
    const start = performance.now();

    const tick = (now: number) => {
      if (exitStartedRef.current) return;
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
        beginExit();
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [beginExit, onComplete, reducedMotion]);

  const currentFrame = String(
    Math.min(TOTAL_FRAMES, Math.max(1, Math.round((progress / 100) * TOTAL_FRAMES)))
  ).padStart(4, "0");

  const handleSkip = () => {
    setProgress(100);
    beginExit();
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 ${
        exiting ? "pointer-events-none" : ""
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      {/* Background fades out while logo flies smoothly to the navbar slot */}
      <div
        className={`absolute inset-0 bg-[#0d0204] transition-opacity duration-500 ${
          exiting ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Subtle crimson radial bloom */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(168, 10, 22, 0.24) 0%, rgba(13, 2, 4, 0) 62%)",
          }}
        />
      </div>

      {/* Big logo centered above the card — shrinks & flies into navbar logo spot on finish */}
      <div
        ref={logoRef}
        className="relative z-20 mb-6 flex items-center justify-center will-change-transform"
        style={{
          transform: exiting && flyTransform ? flyTransform : undefined,
          transition: exiting
            ? "transform 600ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease"
            : undefined,
          opacity: exiting && !flyTransform ? 0 : 1,
        }}
      >
        <div className={exiting ? "" : "logo-pulse"}>
          <BrandLogo
            className="h-[72px] w-[72px] sm:h-[88px] sm:w-[88px]"
            borderWidth={3}
            hoverScale={false}
          />
        </div>
      </div>

      {/* Render card */}
      <div
        className={`liquid-glass-pill relative z-10 w-full max-w-md rounded-3xl p-5 transition-all duration-400 sm:p-6 ${
          exiting ? "opacity-0 scale-[0.97]" : "opacity-100 scale-100"
        }`}
      >
        {/* Top bar */}
        <div className="mb-4 flex items-center justify-between border-b border-[#f5f0ec]/10 pb-3">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#f5f0ec]/80 sm:text-[11px]">
            <BrandLogo
              className="h-5 w-5"
              borderWidth={2}
              hoverScale={false}
              alt=""
            />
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
