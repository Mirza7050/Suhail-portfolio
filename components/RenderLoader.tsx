"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_CONTENT } from "@/lib/content";
import { BrandLogo } from "@/components/BrandLogo";

interface RenderLoaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

const EXIT_DURATION_MS = 620;
const RING_RADIUS = 62;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function RenderLoader({ onComplete, reducedMotion }: RenderLoaderProps) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [exiting, setExiting] = useState(false);
  const [flyTransform, setFlyTransform] = useState<string | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const exitStartedRef = useRef(false);

  const beginExit = useCallback(() => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;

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
    const duration = 1280;
    const start = performance.now();

    const tick = (now: number) => {
      if (exitStartedRef.current) return;
      const raw = Math.min(1, (now - start) / duration);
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

  const ringOffset = RING_CIRCUMFERENCE * (1 - progress / 100);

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
      {/* Clean seamless Teal Ocean backdrop fading smoothly while logo flies to navbar */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[#041d20] transition-opacity duration-500 ${
          exiting ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(46, 212, 199, 0.24) 0%, rgba(11, 107, 110, 0.22) 34%, rgba(4, 29, 32, 0) 68%)",
          }}
        />
      </div>

      {/* Centered Logo inside Loading Circle */}
      <div className="relative z-20 flex flex-col items-center text-center">
        <div className="relative flex h-[144px] w-[144px] items-center justify-center sm:h-[164px] sm:w-[164px]">
          {/* Soft ambient halo behind circle */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-2 rounded-full blur-xl transition-opacity duration-300 ${
              exiting ? "opacity-0" : "opacity-100"
            }`}
            style={{
              background:
                "radial-gradient(circle, rgba(46, 212, 199, 0.34) 0%, rgba(15, 163, 168, 0.1) 60%, transparent 80%)",
            }}
          />

          {/* Progress Ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 140 140"
            className={`absolute inset-0 h-full w-full -rotate-90 transition-opacity duration-300 ${
              exiting ? "opacity-0" : "opacity-100"
            }`}
          >
            <circle
              cx="70"
              cy="70"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(217, 250, 246, 0.12)"
              strokeWidth="2.5"
            />
            <circle
              cx="70"
              cy="70"
              r={RING_RADIUS}
              fill="none"
              stroke="url(#loader-ring-gradient)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={ringOffset}
              style={{
                filter: "drop-shadow(0 0 10px rgba(46, 212, 199, 0.72))",
              }}
            />
            <defs>
              <linearGradient id="loader-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0FA3A8" />
                <stop offset="55%" stopColor="#2ED4C7" />
                <stop offset="100%" stopColor="#D9FAF6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Flying BrandLogo */}
          <div
            ref={logoRef}
            className="relative z-20 flex items-center justify-center will-change-transform"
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
                className="h-[82px] w-[82px] sm:h-[94px] sm:w-[94px]"
                borderWidth={3}
                hoverScale={false}
              />
            </div>
          </div>
        </div>

        {/* Brand Name + Minimal Percentage below Logo */}
        <div
          className={`mt-6 flex flex-col items-center gap-2 transition-all duration-[400ms] ${
            exiting ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          <p className="font-display-cinema text-gloss-white text-xl font-extrabold tracking-[-0.02em] sm:text-2xl">
            {SITE_CONTENT.meta.brand}
          </p>
          <p className="text-xs font-normal tracking-[0.04em] tabular-nums text-[#82ECE4]/85 sm:text-[13px]">
            {progress}%
          </p>
        </div>
      </div>

      {/* Subtle Skip action */}
      <button
        type="button"
        onClick={handleSkip}
        className={`liquid-glass-pill fixed bottom-7 z-20 cursor-pointer rounded-full px-4 py-1.5 text-[11px] font-medium tracking-[0.02em] text-[#bceae5] transition-all duration-300 hover:border-[#2ED4C7]/60 hover:text-[#f0fdfb] ${
          exiting ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        {SITE_CONTENT.loader.skipLabel}
      </button>
    </div>
  );
}
