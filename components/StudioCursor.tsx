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
  const ringArcRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLSpanElement | null>(null);
  const prismWrapRef = useRef<HTMLDivElement | null>(null);
  const prismBodyRef = useRef<HTMLDivElement | null>(null);
  const rippleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Only activate on desktop/laptop fine-pointer devices respecting reduced-motion
    const mqPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mqPointer.matches || mqMotion.matches) return;

    const root = rootRef.current;
    const aura = auraRef.current;
    const ringWrap = ringWrapRef.current;
    const ringArc = ringArcRef.current;
    const badge = badgeRef.current;
    const prismWrap = prismWrapRef.current;
    const prismBody = prismBodyRef.current;
    const ripple = rippleRef.current;
    if (!root || !aura || !ringWrap || !ringArc || !badge || !prismWrap || !prismBody || !ripple) {
      return;
    }

    const html = document.documentElement;
    let active = false;
    let visible = false;
    let pressed = false;
    let mode: CursorMode = "default";
    let modeText = "";

    // Raw pointer target & spring-interpolated states
    let targetX = -200;
    let targetY = -200;
    let ringX = -200;
    let ringY = -200;
    let auraX = -200;
    let auraY = -200;
    let tiltX = 0;
    let tiltY = 0;
    let spinAngle = 0;
    let ringScale = 1;
    let prismScale = 1;
    let rippleStart = 0;
    let rippleX = 0;
    let rippleY = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const applyModeClasses = (nextMode: CursorMode, nextText: string) => {
      if (mode === nextMode && modeText === nextText) return;
      mode = nextMode;
      modeText = nextText;
      root.dataset.cursorMode = nextMode;
      badge.textContent = nextText;
    };

    const detectMode = (el: EventTarget | null) => {
      if (!(el instanceof Element)) {
        applyModeClasses("default", "");
        return;
      }

      const slider = el.closest('[role="slider"]');
      if (slider) {
        applyModeClasses("drag", "SCRUB");
        return;
      }

      const videoTarget = el.closest(VIDEO_CARD_SELECTOR);
      if (videoTarget) {
        const btnLabel = (videoTarget.getAttribute("aria-label") || "").toLowerCase();
        if (btnLabel.includes("play")) {
          applyModeClasses("play", "PLAY");
          return;
        }
        if (btnLabel.includes("close")) {
          applyModeClasses("interactive", "CLOSE");
          return;
        }
      }

      const interactive = el.closest(INTERACTIVE_SELECTOR);
      if (interactive) {
        // Keep ring crystal-clear over buttons/links so label copy underneath stays 100% readable
        applyModeClasses("interactive", "");
        return;
      }

      applyModeClasses("default", "");
    };

    const scheduleFrame = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    };

    const render = (now: number) => {
      rafId = 0;
      const dt = Math.min(40, Math.max(4, now - lastTime));
      lastTime = now;
      const k = dt / 16.67;

      // Velocity from spring delta
      const dx = targetX - ringX;
      const dy = targetY - ringY;
      const speed = Math.min(90, Math.hypot(dx, dy));

      // Smooth damped spring interpolation
      const ringEase = 1 - Math.pow(0.8, k);
      const auraEase = 1 - Math.pow(0.89, k);
      const tiltEase = 1 - Math.pow(0.76, k);

      ringX += dx * ringEase;
      ringY += dy * ringEase;
      auraX += (targetX - auraX) * auraEase;
      auraY += (targetY - auraY) * auraEase;

      // 3D banking tilt driven by cursor velocity
      const targetTiltX = Math.max(-28, Math.min(28, -dy * 0.9));
      const targetTiltY = Math.max(-28, Math.min(28, dx * 0.9));
      tiltX += (targetTiltX - tiltX) * tiltEase;
      tiltY += (targetTiltY - tiltY) * tiltEase;

      // Subtle continuous gyroscopic aperture rotation (speeds up on hover/motion)
      const spinSpeed = mode === "play" ? 1.8 : mode === "interactive" ? 1.15 : 0.42;
      spinAngle = (spinAngle + (spinSpeed + speed * 0.06) * k) % 360;

      // Mode-based target scales
      const desiredRingScale = pressed
        ? 0.84
        : mode === "play"
          ? 1.72
          : mode === "drag"
            ? 1.48
            : mode === "interactive"
              ? 1.32
              : 1 + Math.min(0.24, speed * 0.004);

      const desiredPrismScale = pressed
        ? 0.78
        : mode === "default"
          ? 1
          : 0.48;

      ringScale += (desiredRingScale - ringScale) * ringEase;
      prismScale += (desiredPrismScale - prismScale) * ringEase;

      // Directional velocity stretch for the floating 3D lens
      const moveAngle = speed > 1.2 ? Math.atan2(dy, dx) * (180 / Math.PI) : 0;
      const stretch = mode === "default" ? Math.min(0.22, speed * 0.0038) : 0;

      // Apply GPU-composited transforms only (zero layout thrash)
      aura.style.transform = `translate3d(${(auraX - 110).toFixed(1)}px, ${(auraY - 110).toFixed(1)}px, 0)`;

      ringWrap.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) perspective(420px) rotateX(${(tiltX * 0.85).toFixed(1)}deg) rotateY(${(tiltY * 0.85).toFixed(1)}deg) rotate(${moveAngle.toFixed(1)}deg) scale(${(ringScale + stretch).toFixed(3)}, ${(ringScale - stretch * 0.55).toFixed(3)}) rotate(${(-moveAngle).toFixed(1)}deg)`;

      ringArc.style.transform = `rotate(${spinAngle.toFixed(1)}deg)`;

      prismWrap.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0)`;
      prismBody.style.transform = `perspective(320px) rotateX(${tiltX.toFixed(1)}deg) rotateY(${tiltY.toFixed(1)}deg) scale(${prismScale.toFixed(3)})`;

      // Click shockwave impulse
      let rippleRunning = false;
      if (rippleStart > 0) {
        const elapsed = now - rippleStart;
        const dur = 460;
        if (elapsed < dur) {
          rippleRunning = true;
          const t = elapsed / dur;
          const eased = 1 - Math.pow(1 - t, 3);
          const sc = 0.45 + eased * 1.95;
          ripple.style.opacity = `${((1 - t) * 0.72).toFixed(3)}`;
          ripple.style.transform = `translate3d(${rippleX.toFixed(1)}px, ${rippleY.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        } else {
          rippleStart = 0;
          ripple.style.opacity = "0";
        }
      }

      // Keep running smoothly while visible (continuous crisp gyro drift + zero snap on move)
      if (visible || rippleRunning || speed > 0.25) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      targetX = e.clientX;
      targetY = e.clientY;

      if (!active) {
        active = true;
        ringX = targetX;
        ringY = targetY;
        auraX = targetX;
        auraY = targetY;
        html.classList.add("studio-cursor-active");
      }

      if (!visible) {
        visible = true;
        root.style.opacity = "1";
      }

      detectMode(e.target);
      scheduleFrame();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      pressed = true;
      rippleStart = performance.now();
      rippleX = e.clientX;
      rippleY = e.clientY;
      scheduleFrame();
    };

    const handlePointerUp = () => {
      pressed = false;
      scheduleFrame();
    };

    const handlePointerLeave = () => {
      visible = false;
      pressed = false;
      root.style.opacity = "0";
    };

    const handlePointerEnter = () => {
      if (!active) return;
      visible = true;
      root.style.opacity = "1";
      scheduleFrame();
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
      if (rafId) cancelAnimationFrame(rafId);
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
      className="studio-cursor-layer pointer-events-none fixed inset-0 z-[9999] overflow-hidden opacity-0 transition-opacity duration-200"
    >
      {/* Layer 1: Volumetric petrol-cyan optical light halo */}
      <div
        ref={auraRef}
        className="studio-cursor-aura pointer-events-none fixed top-0 left-0 will-change-transform"
      />

      {/* Layer 2: Click aperture shockwave ripple */}
      <div
        ref={rippleRef}
        className="studio-cursor-ripple pointer-events-none fixed top-0 left-0 opacity-0 will-change-transform"
      />

      {/* Layer 3: Floating 3D gyroscopic liquid-glass lens ring */}
      <div
        ref={ringWrapRef}
        className="studio-cursor-ring-wrap pointer-events-none fixed top-0 left-0 will-change-transform"
      >
        <div className="studio-cursor-ring">
          <div ref={ringArcRef} className="studio-cursor-arc" />
          <div className="studio-cursor-specular" />
          <span ref={badgeRef} className="studio-cursor-badge" />
        </div>
      </div>

      {/* Layer 4: Zero-latency 3D beveled crystalline pointer prism */}
      <div
        ref={prismWrapRef}
        className="studio-cursor-prism-wrap pointer-events-none fixed top-0 left-0 will-change-transform"
      >
        <div ref={prismBodyRef} className="studio-cursor-prism">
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
