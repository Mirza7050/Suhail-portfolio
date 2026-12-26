"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_CONTENT } from "@/lib/content";
import { BrandLogo } from "@/components/BrandLogo";

interface RenderLoaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

const EXIT_DURATION_MS = 620;
const OUTLINE_RADIUS = 47;
const OUTLINE_CIRCUMFERENCE = 2 * Math.PI * OUTLINE_RADIUS;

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

  const outlineOffset = OUTLINE_CIRCUMFERENCE * (1 - progress / 100);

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
        className={`absolute inset-0 bg-[#011316] transition-opacity duration-500 ${
          exiting ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(15, 192, 208, 0.24) 0%, rgba(1, 74, 81, 0.22) 34%, rgba(1, 19, 22, 0) 68%)",
          }}
        />
      </div>

      {/* Centered Logo with simple tight cyan-blue progress outline only */}
      <div className="relative z-20 flex flex-col items-center text-center">
        <div
          ref={logoRef}
          className="relative z-20 flex h-[96px] w-[96px] items-center justify-center will-change-transform sm:h-[108px] sm:w-[108px]"
          style={{
            transform: exiting && flyTransform ? flyTransform : undefined,
            transition: exiting
              ? "transform 600ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease"
              : undefined,
            opacity: exiting && !flyTransform ? 0 : 1,
          }}
        >
          <div className={`relative flex h-full w-full items-center justify-center ${exiting ? "" : "logo-pulse"}`}>
            <BrandLogo
              className="h-[88px] w-[88px] sm:h-[100px] sm:w-[100px]"
              showOutline={false}
              hoverScale={false}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            >
              <circle
                cx="50"
                cy="50"
                r={OUTLINE_RADIUS}
                fill="none"
                stroke="#0FC0D0"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={OUTLINE_CIRCUMFERENCE}
                strokeDashoffset={outlineOffset}
              />
            </svg>
          </div>
        </div>

        {/* Brand Name + Minimal Percentage below Logo */}
        <div
          className={`mt-6 flex flex-col items-center gap-2 transition-all duration-[400ms] ${
            exiting ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          <p className="font-display-cinema text-gloss-white text-xl font-black tracking-[-0.02em] sm:text-2xl">
            {SITE_CONTENT.meta.brand}
          </p>
          <p className="text-xs font-bold tracking-[0.04em] tabular-nums text-[#6EE0EC]/85 sm:text-[13px]">
            {progress}%
          </p>
        </div>
      </div>
    </div>
  );
}
