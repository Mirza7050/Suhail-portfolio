"use client";

import { useRef } from "react";
import { SITE_CONTENT } from "@/lib/content";
import { BrandLogo } from "@/components/BrandLogo";

interface TopTimelineProps {
  timecodeRef: React.RefObject<HTMLSpanElement | null>;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  playheadRef: React.RefObject<HTMLDivElement | null>;
}

export function TopTimeline({
  timecodeRef,
  progressBarRef,
  playheadRef,
}: TopTimelineProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const seekToClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / Math.max(1, rect.width)));
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: ratio * maxScroll, behavior: "auto" });
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-45 border-b border-white/16 bg-gradient-to-b from-white/[0.10] via-[#2b050d]/60 to-[#180307]/68 shadow-[inset_0_-1px_0_rgba(255,255,255,0.08),0_10px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl backdrop-saturate-180">
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between gap-2 px-3 sm:h-14 sm:gap-3 sm:px-8">
        {/* Brand clickable group: logo + name + REEL // 26 aligned on one line */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-[10px] whitespace-nowrap transition-opacity hover:opacity-90"
        >
          <BrandLogo
            id="navbar-brand-logo"
            className="h-[34px] w-[34px] sm:h-10 sm:w-10"
            borderWidth={3}
          />
          <span className="flex items-baseline gap-2.5">
            <span className="font-display-cinema text-[13px] leading-none tracking-[0.05em] text-[#f8f3f0] sm:text-lg">
              {SITE_CONTENT.meta.brand}
            </span>
            <span className="hidden font-mono text-[10px] leading-none tracking-[0.2em] text-[#d6c8c3]/75 lg:inline">
              {SITE_CONTENT.meta.brandTag}
            </span>
          </span>
        </a>

        {/* Live Timecode Counter — mutated directly inside rAF loop */}
        <div
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-2.5 py-1 font-mono text-[10px] tabular-nums tracking-[0.08em] text-[#f8f3f0] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] sm:gap-2 sm:px-3.5 sm:text-xs sm:tracking-[0.12em]"
          aria-label="Scroll timeline timecode"
        >
          <span className="text-[9px] font-semibold tracking-[0.16em] text-[#ff475a] sm:text-[10px] sm:tracking-[0.18em]">
            TC
          </span>
          <span ref={timecodeRef}>00:00:00:00</span>
        </div>

        {/* Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {SITE_CONTENT.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#d6c8c3] transition-all hover:bg-white/12 hover:text-[#f8f3f0]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Compact mobile contact jump */}
        <a
          href="#contact"
          className="shrink-0 rounded-full border border-white/25 bg-[#e81b31]/35 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#f8f3f0] shadow-[inset_0_1px_0_rgba(255,255,255,0.32)] transition-colors hover:bg-[#e81b31]/55 md:hidden"
        >
          Contact
        </a>
      </div>

      {/* Interactive Timeline Scrubber */}
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Timeline scroll scrubber"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          seekToClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          seekToClientX(e.clientX);
        }}
        onPointerUp={(e) => {
          draggingRef.current = false;
          e.currentTarget.releasePointerCapture(e.pointerId);
        }}
        onKeyDown={(e) => {
          const step = window.innerHeight * 0.5;
          if (e.key === "ArrowRight") {
            window.scrollBy({ top: step, behavior: "smooth" });
          } else if (e.key === "ArrowLeft") {
            window.scrollBy({ top: -step, behavior: "smooth" });
          }
        }}
        className="timeline-ticks relative h-2.5 w-full cursor-ew-resize overflow-hidden border-t border-[#f5f0ec]/10 bg-[#080102]/90"
        title="Click or drag timeline to scrub page"
      >
        <div
          ref={progressBarRef}
          className="absolute inset-y-0 left-0 origin-left bg-gradient-to-r from-[#6c060e] via-[#c81020] to-[#ff293b]"
          style={{ width: "100%", transform: "scaleX(0)" }}
        />
        <div
          ref={playheadRef}
          className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-[#f5f0ec] shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          style={{ transform: "translate3d(0px, 0, 0)" }}
        />
      </div>
    </header>
  );
}
