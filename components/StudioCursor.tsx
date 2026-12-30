"use client";

import { useEffect, useRef } from "react";

type CursorMode = "default" | "interactive" | "play" | "drag";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="slider"], summary, label[for], input[type="submit"], input[type="button"]';
const VIDEO_CARD_SELECTOR = "[data-video-card], .group\\/player, article.clip-card button";

export function StudioCursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const ringWrapRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLSpanElement | null>(null);
  const prismWrapRef = useRef<HTMLDivElement | null>(null);
  const rippleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Only activate on desktop/laptop fine-pointer devices respecting reduced-motion
    const mqPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mqPointer.matches || mqMotion.matches) return;

    const root = rootRef.current;
    const aura = auraRef.current;
    const ringWrap = ringWrapRef.current;
    const badge = badgeRef.current;
    const prismWrap = prismWrapRef.current;
    const ripple = rippleRef.current;
    if (!root || !aura || !ringWrap || !badge || !prismWrap || !ripple) {
      return;
    }

    const html = document.documentElement;
    let active = false;
    let visible = false;
    let mode: CursorMode = "default";
    let modeText = "";
    let rippleRaf = 0;

    const applyMode = (nextMode: CursorMode, nextText: string) => {
      if (mode === nextMode && modeText === nextText) return;
      mode = nextMode;
      modeText = nextText;
      root.dataset.cursorMode = nextMode;
      badge.textContent = nextText;
    };

    const detectMode = (el: EventTarget | null) => {
      if (!(el instanceof Element)) {
        applyMode("default", "");
        return;
      }

      if (el.closest('[role="slider"]')) {
        applyMode("drag", "SCRUB");
        return;
      }

      const videoTarget = el.closest(VIDEO_CARD_SELECTOR);
      if (videoTarget) {
        const btnLabel = (videoTarget.getAttribute("aria-label") || "").toLowerCase();
        if (btnLabel.includes("play")) {
          applyMode("play", "PLAY");
          return;
        }
        if (btnLabel.includes("close")) {
          applyMode("interactive", "");
          return;
        }
      }

      if (el.closest(INTERACTIVE_SELECTOR)) {
        applyMode("interactive", "");
        return;
      }

      applyMode("default", "");
    };

    const positionAll = (x: number, y: number) => {
      const tx = `translate3d(${x}px, ${y}px, 0)`;
      prismWrap.style.transform = tx;
      ringWrap.style.transform = tx;
      aura.style.transform = `translate3d(${x - 100}px, ${y - 100}px, 0)`;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      // 1:1 hardware-instant direct positioning (zero rAF lag, zero spring drag)
      positionAll(e.clientX, e.clientY);

      if (!active) {
        active = true;
        html.classList.add("studio-cursor-active");
      }
      if (!visible) {
        visible = true;
        root.style.opacity = "1";
      }

      detectMode(e.target);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      root.dataset.cursorPressed = "true";

      if (rippleRaf) cancelAnimationFrame(rippleRaf);
      const startX = e.clientX;
      const startY = e.clientY;
      const startTime = performance.now();
      const dur = 300;

      const tickRipple = (now: number) => {
        const t = Math.min(1, (now - startTime) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        ripple.style.opacity = ((1 - t) * 0.7).toFixed(3);
        ripple.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(${(0.45 + eased * 1.75).toFixed(3)})`;
        if (t < 1) {
          rippleRaf = requestAnimationFrame(tickRipple);
        } else {
          rippleRaf = 0;
          ripple.style.opacity = "0";
        }
      };

      rippleRaf = requestAnimationFrame(tickRipple);
    };

    const handlePointerUp = () => {
      delete root.dataset.cursorPressed;
    };

    const handlePointerLeave = () => {
      visible = false;
      delete root.dataset.cursorPressed;
      root.style.opacity = "0";
    };

    const handlePointerEnter = () => {
      if (!active) return;
      visible = true;
      root.style.opacity = "1";
    };

    const handleMediaChange = () => {
      if (!mqPointer.matches || mqMotion.matches) {
        html.classList.remove("studio-cursor-active");
        root.style.opacity = "0";
        visible = false;
        active = false;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    document.addEventListener("mouseenter", handlePointerEnter);
    mqPointer.addEventListener("change", handleMediaChange);
    mqMotion.addEventListener("change", handleMediaChange);

    return () => {
      if (rippleRaf) cancelAnimationFrame(rippleRaf);
      html.classList.remove("studio-cursor-active");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handlePointerLeave);
      document.removeEventListener("mouseenter", handlePointerEnter);
      mqPointer.removeEventListener("change", handleMediaChange);
      mqMotion.removeEventListener("change", handleMediaChange);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-cursor-mode="default"
      className="studio-cursor-layer pointer-events-none fixed inset-0 z-[9999] overflow-hidden opacity-0 transition-opacity duration-150"
    >
      {/* Layer 1: Soft petrol-cyan optical halo */}
      <div
        ref={auraRef}
        className="studio-cursor-aura pointer-events-none fixed top-0 left-0 will-change-transform"
      />

      {/* Layer 2: Click aperture shockwave ripple */}
      <div
        ref={rippleRef}
        className="studio-cursor-ripple pointer-events-none fixed top-0 left-0 opacity-0 will-change-transform"
      />

      {/* Layer 3: Zero-lag 3D gyroscopic liquid-glass lens ring (CSS GPU spin + CSS GPU morph) */}
      <div
        ref={ringWrapRef}
        className="studio-cursor-ring-wrap pointer-events-none fixed top-0 left-0 will-change-transform"
      >
        <div className="studio-cursor-ring">
          <div className="studio-cursor-arc" />
          <div className="studio-cursor-specular" />
          <span ref={badgeRef} className="studio-cursor-badge" />
        </div>
      </div>

      {/* Layer 4: Zero-latency 3D beveled crystalline pointer prism */}
      <div
        ref={prismWrapRef}
        className="studio-cursor-prism-wrap pointer-events-none fixed top-0 left-0 will-change-transform"
      >
        <div className="studio-cursor-prism">
          <svg
            viewBox="0 0 32 32"
            width="28"
            height="28"
            fill="none"
            className="studio-cursor-svg"
          >
            <defs>
              <linearGradient id="sc-face-left" x1="2" y1="2" x2="18" y2="26" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F1FDFF" />
                <stop offset="48%" stopColor="#6EE0EC" />
                <stop offset="100%" stopColor="#0FC0D0" />
              </linearGradient>
              <linearGradient id="sc-face-right" x1="12" y1="8" x2="26" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#A6ECF3" />
                <stop offset="55%" stopColor="#027782" />
                <stop offset="100%" stopColor="#012529" />
              </linearGradient>
              <linearGradient id="sc-ridge" x1="4" y1="3" x2="15" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#0FC0D0" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* Extruded 3D obsidian depth bevel */}
            <path
              d="M5.6 4.4 L26.2 17.6 L16.2 19.6 L12.4 28.4 Z"
              fill="#011215"
              fillOpacity="0.88"
            />
            {/* Left luminous crystal facet */}
            <path
              d="M4.2 2.4 L12.2 25.2 L14.4 16.4 Z"
              fill="url(#sc-face-left)"
              stroke="#011316"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            {/* Right deep petrol-cyan crystal facet */}
            <path
              d="M4.2 2.4 L24.6 15.2 L14.4 16.4 Z"
              fill="url(#sc-face-right)"
              stroke="#011316"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            {/* Center specular glass ridge catching studio light */}
            <path
              d="M4.2 2.4 L14.4 16.4"
              stroke="url(#sc-ridge)"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            {/* Micro ice-white precision tip glint */}
            <circle cx="4.6" cy="2.9" r="1.45" fill="#FFFFFF" />
          </svg>
        </div>
      </div>
    </div>
  );
}
