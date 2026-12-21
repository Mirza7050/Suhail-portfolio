"use client";

import { Pause, Play, RotateCcw, Sparkles, Compass } from "lucide-react";

interface BottomDockProps {
  touring: boolean;
  animationsEnabled: boolean;
  paused: boolean;
  activeCursorCount: number;
  maxCursors: number;
  onToggleTour: () => void;
  onToggleAnimations: () => void;
  onTogglePause: () => void;
  onReplay: () => void;
}

export function BottomDock({
  touring,
  animationsEnabled,
  paused,
  activeCursorCount,
  maxCursors,
  onToggleTour,
  onToggleAnimations,
  onTogglePause,
  onReplay,
}: BottomDockProps) {
  return (
    <div className="pointer-events-none fixed right-0 bottom-4 left-0 z-46 flex justify-center px-3 sm:bottom-5">
      <div
        className="liquid-glass-pill pointer-events-auto flex items-center gap-1 rounded-full p-1.5 sm:gap-1.5"
        role="toolbar"
        aria-label="Portfolio timeline controls"
      >
        {/* Tour button (auto-scroll for recording reels) */}
        <button
          type="button"
          onClick={onToggleTour}
          aria-pressed={touring}
          className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-all duration-200 active:scale-95 sm:gap-2 sm:px-4 sm:text-[11px] ${
            touring
              ? "border border-white/40 bg-gradient-to-b from-[#ff475a] to-[#c91026] text-[#f8f3f0] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_0_24px_rgba(255,58,79,0.55)]"
              : "bg-white/[0.08] text-[#f8f3f0] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-white/[0.18]"
          }`}
          title="Auto-scroll tour for recording reels (Key: T)"
        >
          <Compass className={`h-3.5 w-3.5 ${touring ? "animate-spin" : ""}`} />
          <span>{touring ? "Stop Tour" : "Tour"}</span>
          <kbd className="hidden rounded border border-current/30 px-1 py-0.5 text-[9px] leading-none opacity-75 sm:inline">
            T
          </kbd>
        </button>

        <div className="h-5 w-px bg-white/18" />

        {/* Animations toggle */}
        <button
          type="button"
          onClick={onToggleAnimations}
          aria-pressed={animationsEnabled}
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-all duration-200 active:scale-95 sm:px-3.5 sm:text-[11px] ${
            animationsEnabled
              ? "text-[#f8f3f0] hover:bg-white/[0.14]"
              : "bg-white/[0.06] text-[#d6c8c3]/75 hover:bg-white/[0.14]"
          }`}
          title="Toggle cursor build animations (Key: A)"
        >
          <Sparkles
            className={`h-3.5 w-3.5 ${animationsEnabled ? "text-[#ff475a]" : "text-[#a68f88]"}`}
          />
          <span className="hidden sm:inline">{animationsEnabled ? "Anim On" : "Anim Off"}</span>
          <kbd className="hidden rounded border border-current/30 px-1 py-0.5 text-[9px] leading-none opacity-75 sm:inline">
            A
          </kbd>
        </button>

        {/* Pause / Resume */}
        <button
          type="button"
          onClick={onTogglePause}
          aria-pressed={paused}
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-all duration-200 active:scale-95 sm:px-3.5 sm:text-[11px] ${
            paused
              ? "bg-[#f2c97d]/25 text-[#f8dfa3] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
              : "text-[#f8f3f0] hover:bg-white/[0.14]"
          }`}
          title="Pause or resume cursor swarm and tour (Key: P)"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{paused ? "Resume" : "Pause"}</span>
          <kbd className="hidden rounded border border-current/30 px-1 py-0.5 text-[9px] leading-none opacity-75 sm:inline">
            P
          </kbd>
        </button>

        {/* Quick replay */}
        <button
          type="button"
          onClick={onReplay}
          className="flex items-center justify-center rounded-full p-2 text-[#d6c8c3] transition-all duration-200 hover:bg-white/[0.14] hover:text-[#f8f3f0] active:scale-95"
          title="Replay cursor build from top"
          aria-label="Replay cursor build from top"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>

        {/* Live cursor readout on desktop */}
        <div className="hidden items-center gap-1.5 border-l border-white/16 pl-3 pr-2 font-mono text-[10px] tracking-[0.1em] text-[#d6c8c3]/88 md:flex">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              paused
                ? "bg-[#f2c97d]"
                : activeCursorCount > 0
                  ? "bg-[#ff3a4f]"
                  : "bg-[#6fd08c]"
            }`}
          />
          <span className="tabular-nums">
            {paused ? "PAUSED" : `${activeCursorCount}/${maxCursors} CUR`}
          </span>
        </div>
      </div>
    </div>
  );
}
