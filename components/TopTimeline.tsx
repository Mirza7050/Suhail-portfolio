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
    <header className="fixed top-0 right-0 left-0 z-45 border-b border-[#D6FAFD]/16 bg-gradient-to-b from-[#D6FAFD]/[0.09] via-[#021E22]/66 to-[#011316]/74 shadow-[inset_0_-1px_0_rgba(214,250,253,0.08),0_10px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl backdrop-saturate-180">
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
          <span className="font-display-cinema truncate text-[11px] font-black leading-none tracking-[-0.01em] text-[#F1FDFF] min-[390px]:text-[13px] sm:text-base lg:text-lg">
            {SITE_CONTENT.meta.brand}
          </span>
        </a>

        {/* Floating Liquid-Glass Navigation Pill (exact Shorts Vault category bar style) */}
        <nav className="hidden items-center md:flex" aria-label="Primary navigation">
          <div className="liquid-glass-pill rounded-full px-2 py-1.5 lg:px-3 lg:py-1.5">
            <div className="flex items-center gap-1 lg:gap-1.5">
              {SITE_CONTENT.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="shrink-0 whitespace-nowrap rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#A6DCE3] transition-all hover:bg-[#D6FAFD]/14 hover:text-[#F1FDFF] lg:px-3.5 lg:py-1.5 lg:text-[11px]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Compact mobile contact jump */}
        <a
          href="#contact"
          className="shrink-0 rounded-full border border-[#6EE0EC]/35 bg-[#026E78]/35 px-3.5 py-1.5 text-[12px] font-bold tracking-[-0.01em] text-[#F1FDFF] shadow-[inset_0_1px_0_rgba(214,250,253,0.32)] transition-colors hover:bg-[#0FC0D0]/45 md:hidden"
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
        className="timeline-ticks relative h-2.5 w-full cursor-ew-resize overflow-hidden border-t border-[#D6FAFD]/12 bg-[#011316]/90"
        title="Click or drag timeline to scrub page"
      >
        <div
          ref={progressBarRef}
          className="absolute inset-y-0 left-0 origin-left bg-gradient-to-r from-[#014A51] via-[#026E78] to-[#0FC0D0]"
          style={{ width: "100%", transform: "scaleX(0)" }}
        />
        <div
          ref={playheadRef}
          className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-[#D6FAFD] shadow-[0_0_10px_rgba(110,224,236,0.9)]"
          style={{ transform: "translate3d(0px, 0, 0)" }}
        />
      </div>
    </header>
  );
}
