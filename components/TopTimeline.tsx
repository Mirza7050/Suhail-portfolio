"use client";

import { useRef } from "react";
import { SITE_CONTENT } from "@/lib/content";
import { BrandLogo } from "@/components/BrandLogo";

interface TopTimelineProps {
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  playheadRef: React.RefObject<HTMLDivElement | null>;
}

export function TopTimeline({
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
    <header className="fixed top-0 right-0 left-0 z-45 border-b border-[#D9FAF6]/16 bg-gradient-to-b from-[#D9FAF6]/[0.09] via-[#062C30]/66 to-[#041d20]/74 shadow-[inset_0_-1px_0_rgba(217,250,246,0.08),0_10px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl backdrop-saturate-180">
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between gap-2 px-3 sm:h-14 sm:gap-3 sm:px-8">
        {/* Brand clickable group: logo + bold wide name */}
        <a
          href="#top"
          className="group flex min-w-0 shrink items-center gap-[8px] whitespace-nowrap transition-opacity hover:opacity-90 sm:gap-[10px]"
        >
          <BrandLogo
            id="navbar-brand-logo"
            className="h-[32px] w-[32px] sm:h-10 sm:w-10"
            borderWidth={3}
          />
          <span className="font-display-cinema truncate text-[11px] font-black leading-none tracking-[-0.01em] text-[#f0fdfb] min-[390px]:text-[13px] sm:text-base lg:text-lg">
            {SITE_CONTENT.meta.brand}
          </span>
        </a>

        {/* Navigation (TC timecode removed) */}
        <nav className="hidden items-center gap-0.5 md:flex lg:gap-1" aria-label="Primary navigation">
          {SITE_CONTENT.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#bceae5] transition-all hover:bg-[#D9FAF6]/14 hover:text-[#f0fdfb] lg:px-3.5 lg:text-[13px]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Compact mobile contact jump */}
        <a
          href="#contact"
          className="shrink-0 rounded-full border border-[#82ECE4]/35 bg-[#0FA3A8]/35 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#f0fdfb] shadow-[inset_0_1px_0_rgba(217,250,246,0.32)] transition-colors hover:bg-[#2ED4C7]/45 md:hidden"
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
        className="timeline-ticks relative h-2.5 w-full cursor-ew-resize overflow-hidden border-t border-[#D9FAF6]/12 bg-[#041d20]/90"
        title="Click or drag timeline to scrub page"
      >
        <div
          ref={progressBarRef}
          className="absolute inset-y-0 left-0 origin-left bg-gradient-to-r from-[#0B6B6E] via-[#0FA3A8] to-[#2ED4C7]"
          style={{ width: "100%", transform: "scaleX(0)" }}
        />
        <div
          ref={playheadRef}
          className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-[#D9FAF6] shadow-[0_0_10px_rgba(130,236,228,0.9)]"
          style={{ transform: "translate3d(0px, 0, 0)" }}
        />
      </div>
    </header>
  );
}
