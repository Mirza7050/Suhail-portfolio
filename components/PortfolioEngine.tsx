"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RenderLoader } from "@/components/RenderLoader";
import { TopTimeline } from "@/components/TopTimeline";
import { BottomDock } from "@/components/BottomDock";

type BuildMode = "type" | "pop" | "wipe";
type CursorPhase = "fly" | "drag" | "reveal";

interface CursorPersona {
  name: string;
  color: string;
  glow: string;
}

const PERSONAS: CursorPersona[] = [
  { name: "SELECT", color: "#ff293b", glow: "rgba(255,41,59,0.45)" },
  { name: "CUT", color: "#f5f0ec", glow: "rgba(245,240,236,0.35)" },
  { name: "TYPE", color: "#f2c97d", glow: "rgba(242,201,125,0.4)" },
  { name: "MASK", color: "#ff6b78", glow: "rgba(255,107,120,0.4)" },
  { name: "GRADE", color: "#e5a07a", glow: "rgba(229,160,122,0.4)" },
  { name: "TRIM", color: "#d6d1ff", glow: "rgba(214,209,255,0.35)" },
];

interface ElementMeta {
  el: HTMLElement;
  mode: BuildMode;
  label: string;
  parent: HTMLElement | null;
  state: "pending" | "active" | "done";
  originalText: string | null;
  canSliceText: boolean;
  priority: number;
  order: number;
}

interface CursorTask {
  slot: number;
  persona: CursorPersona;
  busy: boolean;
  phase: CursorPhase;
  target: ElementMeta | null;
  x: number;
  y: number;
  startX: number;
  startY: number;
  arcOffset: number;
  elapsed: number;
  duration: number;
  idleTime: number;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function formatTimecode(ratio: number): string {
  // Maps 0..1 page scroll to a fictional 01:00:00 (60s) master reel at 24fps
  const totalFrames = Math.round(Math.min(1, Math.max(0, ratio)) * 60 * 24);
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(totalFrames / 24);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `00:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

function findBuildParent(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node) {
    if (node.hasAttribute("data-build")) return node;
    node = node.parentElement;
  }
  return null;
}

export function PortfolioEngine({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [paused, setPaused] = useState(false);
  const [touring, setTouring] = useState(false);
  const [maxCursors, setMaxCursors] = useState(6);
  const [activeCursorCount, setActiveCursorCount] = useState(0);

  // Direct DOM refs updated inside the single requestAnimationFrame loop (zero React churn)
  const timecodeRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const playheadRef = useRef<HTMLDivElement | null>(null);
  const cursorElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const wireframeElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const wireSizeElsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const wipeLineElsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Mutable engine refs shared cleanly inside single rAF loop
  const engineStateRef = useRef({
    loaderDone: false,
    animationsEnabled: true,
    paused: false,
    touring: false,
    reducedMotion: false,
    maxCursors: 6,
    lastActiveCount: 0,
  });

  const metaMapRef = useRef<Map<HTMLElement, ElementMeta>>(new Map());
  const queueRef = useRef<ElementMeta[]>([]);
  const cursorsRef = useRef<CursorTask[]>([]);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const scanRef = useRef<(() => void) | null>(null);
  const completeAllRef = useRef<(() => void) | null>(null);
  const resetAllRef = useRef<(() => void) | null>(null);

  // Keep refs in sync with React controls
  useEffect(() => {
    engineStateRef.current.loaderDone = loaderDone;
    engineStateRef.current.animationsEnabled = animationsEnabled;
    engineStateRef.current.paused = paused;
    engineStateRef.current.touring = touring;
    engineStateRef.current.reducedMotion = reducedMotion;
    engineStateRef.current.maxCursors = maxCursors;
  }, [loaderDone, animationsEnabled, paused, touring, reducedMotion, maxCursors]);

  // Detect reduced motion + responsive cursor budget (6 desktop, 3 phone)
  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqPhone = window.matchMedia("(max-width: 767px)");

    const updatePrefs = () => {
      setReducedMotion(mqMotion.matches);
      if (mqMotion.matches) {
        setAnimationsEnabled(false);
      }
      setMaxCursors(mqPhone.matches ? 3 : 6);
    };

    updatePrefs();
    mqMotion.addEventListener("change", updatePrefs);
    mqPhone.addEventListener("change", updatePrefs);
    return () => {
      mqMotion.removeEventListener("change", updatePrefs);
      mqPhone.removeEventListener("change", updatePrefs);
    };
  }, []);

  // Mark <html> with build-active immediately while animations are enabled
  useEffect(() => {
    const html = document.documentElement;
    if (animationsEnabled && !reducedMotion) {
      html.classList.add("build-active");
    } else {
      html.classList.remove("build-active");
    }
  }, [animationsEnabled, reducedMotion]);

  const hideSlotVisuals = useCallback((slot: number) => {
    const cursorEl = cursorElsRef.current[slot];
    const wireEl = wireframeElsRef.current[slot];
    const wipeEl = wipeLineElsRef.current[slot];
    if (cursorEl) cursorEl.style.opacity = "0";
    if (wireEl) wireEl.style.opacity = "0";
    if (wipeEl) wipeEl.style.opacity = "0";
  }, []);

  // Core single requestAnimationFrame + IntersectionObserver engine
  useEffect(() => {
    const metaMap = metaMapRef.current;
    const queue = queueRef.current;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Initialize 6 reusable cursor slots positioned off-stage edges
    cursorsRef.current = PERSONAS.map((persona, i) => ({
      slot: i,
      persona,
      busy: false,
      phase: "fly",
      target: null,
      x: i % 2 === 0 ? -40 : vw + 40,
      y: vh * (0.2 + (i * 0.13) % 0.65),
      startX: -40,
      startY: vh * 0.5,
      arcOffset: (i % 2 === 0 ? -1 : 1) * (32 + (i * 11) % 36),
      elapsed: 0,
      duration: 380,
      idleTime: 0,
    }));

    const finalizeElement = (meta: ElementMeta) => {
      meta.state = "done";
      meta.el.setAttribute("data-build-state", "done");
      meta.el.style.clipPath = "";
      meta.el.style.opacity = "";
      meta.el.style.transform = "";
      if (meta.canSliceText && meta.originalText !== null) {
        meta.el.textContent = meta.originalText;
      }
    };

    const completeAllImmediately = () => {
      metaMap.forEach((meta) => {
        if (meta.state !== "done") {
          finalizeElement(meta);
        }
      });
      queue.length = 0;
      cursorsRef.current.forEach((c) => {
        c.busy = false;
        c.target = null;
        hideSlotVisuals(c.slot);
      });
      if (engineStateRef.current.lastActiveCount !== 0) {
        engineStateRef.current.lastActiveCount = 0;
        setActiveCursorCount(0);
      }
    };

    const registerElement = (el: HTMLElement, order: number, snapIfActive: boolean) => {
      if (metaMap.has(el)) return;
      const modeAttr = el.getAttribute("data-build");
      const mode: BuildMode =
        modeAttr === "type" || modeAttr === "wipe" || modeAttr === "pop" ? modeAttr : "pop";
      const label = el.getAttribute("data-build-label") || mode.toUpperCase();
      const priorityAttr = Number(el.getAttribute("data-build-priority") ?? "0");
      const priority = Number.isFinite(priorityAttr) ? priorityAttr : 0;
      const parent = findBuildParent(el);

      const canSliceText = mode === "type" && el.children.length === 0;
      const originalText = canSliceText ? el.textContent ?? "" : null;

      const meta: ElementMeta = {
        el,
        mode,
        label,
        parent,
        state: "pending",
        originalText,
        canSliceText,
        priority,
        order,
      };
      metaMap.set(el, meta);

      if (
        snapIfActive ||
        !engineStateRef.current.animationsEnabled ||
        engineStateRef.current.reducedMotion
      ) {
        finalizeElement(meta);
      } else {
        el.setAttribute("data-build-state", "pending");
        observerRef.current?.observe(el);
      }
    };

    const enqueueIfNeeded = (meta: ElementMeta) => {
      if (meta.state !== "pending") return;
      if (queue.includes(meta)) return;
      queue.push(meta);
    };

    const scanDOM = (snapNew = false) => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-build]"));
      nodes.forEach((el, idx) => registerElement(el, idx, snapNew));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const meta = metaMap.get(el);
          if (!meta || meta.state !== "pending") continue;

          if (entry.isIntersecting) {
            enqueueIfNeeded(meta);
          }
        }
      },
      {
        rootMargin: "90px 0px 90px 0px",
        threshold: 0.02,
      }
    );
    observerRef.current = observer;

    const resetAllBuild = () => {
      queue.length = 0;
      cursorsRef.current.forEach((c) => {
        c.busy = false;
        c.target = null;
        c.idleTime = 0;
        hideSlotVisuals(c.slot);
      });

      const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-build]"));
      metaMap.clear();
      observer.disconnect();
      nodes.forEach((el, idx) => {
        el.removeAttribute("data-build-state");
        el.style.clipPath = "";
        el.style.opacity = "";
        el.style.transform = "";
        registerElement(el, idx, false);
      });

      // Immediately enqueue visible top-of-page items so swarm launches cleanly
      metaMap.forEach((meta) => {
        const rect = meta.el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 90 && rect.bottom > -90) {
          enqueueIfNeeded(meta);
        }
      });
    };

    completeAllRef.current = completeAllImmediately;
    resetAllRef.current = resetAllBuild;
    scanRef.current = () => scanDOM(true);

    // Initial scan: mark all elements pending immediately (page starts empty!)
    scanDOM(false);

    // Cancel tour automatically on manual wheel/touch interaction
    const stopTourOnUserInput = () => {
      if (engineStateRef.current.touring) {
        engineStateRef.current.touring = false;
        setTouring(false);
      }
    };
    window.addEventListener("wheel", stopTourOnUserInput, { passive: true });
    window.addEventListener("touchstart", stopTourOnUserInput, { passive: true });

    const handleRescan = () => {
      scanDOM(true);
    };
    window.addEventListener("suhail:rescan", handleRescan);

    // Lightweight Apple-style glass pointer spotlight (updates CSS vars on hovered card only, zero React re-renders)
    const handleGlassPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>(".clip-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
    };
    window.addEventListener("pointermove", handleGlassPointerMove, { passive: true });

    // Buttery inertia wheel & anchor scrolling driven inside the single rAF loop (desktop mouse wheel only; touch stays native)
    let smoothCurrent = window.scrollY;
    let smoothTarget = window.scrollY;
    let smoothActive = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const handleWheel = (e: WheelEvent) => {
      if (engineStateRef.current.reducedMotion) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.body.style.overflow === "hidden") return; // Respect open modals
      if (e.deltaY === 0) return;

      e.preventDefault();
      if (!smoothActive) {
        smoothCurrent = window.scrollY;
        smoothTarget = window.scrollY;
        smoothActive = true;
      }

      // Normalize wheel delta across line/page/pixel modes
      const multiplier =
        e.deltaMode === 1 ? 36 : e.deltaMode === 2 ? window.innerHeight : 1;
      const delta = e.deltaY * multiplier;
      smoothTarget = Math.min(getMaxScroll(), Math.max(0, smoothTarget + delta));
    };

    const handleAnchorClick = (e: MouseEvent) => {
      if (engineStateRef.current.reducedMotion) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const destEl = href === "#top" ? document.body : document.querySelector<HTMLElement>(href);
      if (!destEl) return;

      e.preventDefault();
      if (engineStateRef.current.touring) {
        engineStateRef.current.touring = false;
        setTouring(false);
      }
      smoothCurrent = window.scrollY;
      const headerOffset = href === "#top" ? 0 : 60;
      const rawTop =
        href === "#top"
          ? 0
          : destEl.getBoundingClientRect().top + window.scrollY - headerOffset;
      smoothTarget = Math.min(getMaxScroll(), Math.max(0, rawTop));
      smoothActive = true;
    };

    // If user drags scrollbar or scrubs timeline, yield smoothly
    const syncNativeScroll = () => {
      if (!smoothActive) {
        smoothCurrent = window.scrollY;
        smoothTarget = window.scrollY;
      } else if (Math.abs(window.scrollY - smoothCurrent) > 120) {
        smoothActive = false;
        smoothCurrent = window.scrollY;
        smoothTarget = window.scrollY;
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("scroll", syncNativeScroll, { passive: true });

    // Single requestAnimationFrame loop driving everything
    let rafId = 0;
    let lastTime = performance.now();
    let tourEndPause = 0;
    let sweepAccum = 0;

    const clampCursorX = (x: number) =>
      Math.min(window.innerWidth - 76, Math.max(4, x));

    const loop = (now: number) => {
      const dt = Math.min(48, Math.max(0, now - lastTime));
      lastTime = now;

      const state = engineStateRef.current;

      // 0. Silky frame-rate-independent inertia scroll step (desktop wheel & anchor links)
      if (smoothActive && !state.touring && !state.reducedMotion) {
        const dtSec = dt / 1000;
        const alpha = 1 - Math.exp(-9.5 * dtSec);
        smoothCurrent += (smoothTarget - smoothCurrent) * alpha;
        if (Math.abs(smoothTarget - smoothCurrent) < 0.6) {
          smoothCurrent = smoothTarget;
          smoothActive = false;
        }
        window.scrollTo(0, smoothCurrent);
      } else if (state.touring) {
        smoothActive = false;
        smoothCurrent = window.scrollY;
        smoothTarget = window.scrollY;
      }

      // 1. Update scroll timecode & timeline scrubber (always live, zero React re-renders)
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const maxScroll = Math.max(1, docHeight - winHeight);
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (timecodeRef.current) {
        timecodeRef.current.textContent = formatTimecode(scrollRatio);
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${scrollRatio})`;
      }
      if (playheadRef.current) {
        playheadRef.current.style.transform = `translate3d(${(scrollRatio * window.innerWidth).toFixed(1)}px, 0, 0)`;
      }

      // 2. Tour Mode auto-scroll (ideal for recording reels)
      if (state.touring && !state.paused && state.loaderDone) {
        if (window.scrollY < maxScroll - 2) {
          tourEndPause = 0;
          const pxPerSec = window.innerWidth < 768 ? 92 : 118;
          window.scrollBy(0, (pxPerSec * dt) / 1000);
        } else {
          tourEndPause += dt;
          if (tourEndPause > 1600) {
            state.touring = false;
            setTouring(false);
            tourEndPause = 0;
          }
        }
      }

      // 3. Periodic viewport safety sweep + snap scrolled-above items so nothing stays stuck invisible
      if (state.loaderDone && state.animationsEnabled && !state.reducedMotion) {
        sweepAccum += dt;
        if (sweepAccum >= 180) {
          sweepAccum = 0;
          metaMap.forEach((meta) => {
            if (meta.state !== "pending") return;
            const rect = meta.el.getBoundingClientRect();
            if (rect.bottom < -160) {
              finalizeElement(meta);
            } else if (rect.top < window.innerHeight + 90 && rect.bottom > -90) {
              enqueueIfNeeded(meta);
            }
          });
        }

        for (let i = queue.length - 1; i >= 0; i--) {
          const item = queue[i];
          if (item.state !== "pending") {
            queue.splice(i, 1);
            continue;
          }
          const rect = item.el.getBoundingClientRect();
          if (rect.bottom < -180) {
            finalizeElement(item);
            queue.splice(i, 1);
          }
        }
      }

      // 4. Cursor Swarm Build Logic
      let activeCount = 0;

      if (
        state.loaderDone &&
        state.animationsEnabled &&
        !state.reducedMotion &&
        !state.paused
      ) {
        const budget = state.maxCursors;

        // Sort queue: parents before children, then explicit priority, then top-to-bottom DOM order
        const findReadyIndex = (): number => {
          let bestIdx = -1;
          let bestScore = Infinity;

          for (let i = 0; i < queue.length; i++) {
            const candidate = queue[i];
            if (candidate.state !== "pending") continue;

            // Enforce parent-before-child ordering
            if (candidate.parent) {
              const parentMeta = metaMap.get(candidate.parent);
              if (parentMeta && parentMeta.state === "pending") {
                continue;
              }
            }

            const rect = candidate.el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight + 60 && rect.bottom > -40;
            if (!isVisible) continue;

            const score =
              (candidate.priority > 0 ? -100000 : 0) +
              candidate.order * 10 +
              Math.max(0, rect.top) * 0.05;
            if (score < bestScore) {
              bestScore = score;
              bestIdx = i;
            }
          }
          return bestIdx;
        };

        for (let slot = 0; slot < cursorsRef.current.length; slot++) {
          const cursor = cursorsRef.current[slot];
          const cursorEl = cursorElsRef.current[slot];
          const wireEl = wireframeElsRef.current[slot];
          const wireSizeEl = wireSizeElsRef.current[slot];
          const wipeEl = wipeLineElsRef.current[slot];

          // Respect responsive cursor cap (3 mobile / 6 desktop)
          if (!cursor.busy && slot < budget) {
            const readyIdx = findReadyIndex();
            if (readyIdx !== -1) {
              const nextMeta = queue.splice(readyIdx, 1)[0];
              nextMeta.state = "active";
              nextMeta.el.setAttribute("data-build-state", "framing");

              cursor.busy = true;
              cursor.phase = "fly";
              cursor.target = nextMeta;
              cursor.elapsed = 0;
              cursor.startX = cursor.x;
              cursor.startY = cursor.y;
              cursor.idleTime = 0;

              const rect = nextMeta.el.getBoundingClientRect();
              const dist = Math.hypot(rect.left - cursor.x, rect.top - cursor.y);
              const isPhone = window.innerWidth < 768;
              cursor.duration = Math.min(isPhone ? 210 : 320, Math.max(120, dist * 0.34));
            }
          }

          if (!cursor.busy || !cursor.target) {
            cursor.idleTime += dt;
            if (cursorEl && cursor.idleTime > 420) {
              cursorEl.style.opacity = "0";
            }
            if (wireEl) wireEl.style.opacity = "0";
            if (wipeEl) wipeEl.style.opacity = "0";
            continue;
          }

          activeCount++;
          const meta = cursor.target;
          const rect = meta.el.getBoundingClientRect();
          const pad = 4;
          const left = rect.left - pad;
          const top = rect.top - pad;
          const width = Math.max(24, rect.width + pad * 2);
          const height = Math.max(18, rect.height + pad * 2);

          cursor.elapsed += dt;
          const rawT = Math.min(1, cursor.elapsed / Math.max(1, cursor.duration));

          if (cursor.phase === "fly") {
            const eased = easeInOutCubic(rawT);
            const midArc = Math.sin(rawT * Math.PI) * cursor.arcOffset;
            cursor.x = cursor.startX + (left - cursor.startX) * eased;
            cursor.y = cursor.startY + (top - cursor.startY) * eased + midArc;

            if (cursorEl) {
              cursorEl.style.opacity = "1";
              cursorEl.style.transform = `translate3d(${clampCursorX(cursor.x).toFixed(1)}px, ${cursor.y.toFixed(1)}px, 0) scale(1)`;
            }
            if (wireEl) wireEl.style.opacity = "0";
            if (wipeEl) wipeEl.style.opacity = "0";

            if (rawT >= 1) {
              cursor.phase = "drag";
              cursor.elapsed = 0;
              const isPhone = window.innerWidth < 768;
              cursor.duration = isPhone ? 150 : meta.mode === "pop" ? 180 : meta.mode === "wipe" ? 200 : 170;
            }
          } else if (cursor.phase === "drag") {
            const eased = easeOutCubic(rawT);
            const curW = Math.max(8, width * eased);
            const curH = Math.max(8, height * eased);
            cursor.x = left + curW;
            cursor.y = top + curH;

            if (cursorEl) {
              cursorEl.style.opacity = "1";
              cursorEl.style.transform = `translate3d(${clampCursorX(cursor.x).toFixed(1)}px, ${cursor.y.toFixed(1)}px, 0) scale(0.92)`;
            }
            if (wireEl) {
              wireEl.style.opacity = "1";
              wireEl.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
              wireEl.style.width = `${curW.toFixed(1)}px`;
              wireEl.style.height = `${curH.toFixed(1)}px`;
            }
            if (wireSizeEl) {
              wireSizeEl.textContent = `${Math.round(curW)}×${Math.round(curH)}`;
            }
            if (wipeEl) wipeEl.style.opacity = "0";

            if (rawT >= 1) {
              cursor.phase = "reveal";
              cursor.elapsed = 0;
              meta.el.setAttribute("data-build-state", "revealing");

              if (meta.mode === "type") {
                const charCount = (meta.originalText ?? meta.el.textContent ?? "").length;
                cursor.duration = Math.min(380, Math.max(170, charCount * 20));
                if (meta.canSliceText) {
                  meta.el.textContent = "";
                }
              } else if (meta.mode === "wipe") {
                cursor.duration = 260;
              } else {
                cursor.duration = 160;
              }
            }
          } else if (cursor.phase === "reveal") {
            const eased = easeOutCubic(rawT);

            if (meta.mode === "type") {
              if (meta.canSliceText && meta.originalText !== null) {
                const chars = Math.max(1, Math.ceil(meta.originalText.length * eased));
                meta.el.textContent = meta.originalText.slice(0, chars);
              } else {
                const insetRight = Math.max(0, (1 - eased) * 100);
                meta.el.style.clipPath = `inset(0 ${insetRight.toFixed(1)}% 0 0)`;
              }
              cursor.x = left + width * eased;
              cursor.y = top + height * 0.55;
            } else if (meta.mode === "wipe") {
              const insetRight = Math.max(0, (1 - eased) * 100);
              meta.el.style.clipPath = `inset(0 ${insetRight.toFixed(1)}% 0 0)`;
              cursor.x = left + width * eased;
              cursor.y = top + height * 0.5;

              if (wipeEl) {
                wipeEl.style.opacity = String((1 - rawT * 0.45).toFixed(2));
                wipeEl.style.transform = `translate3d(${(left + width * eased).toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
                wipeEl.style.height = `${height.toFixed(1)}px`;
              }
            } else {
              cursor.x = left + width - 6;
              cursor.y = top + height - 6;
            }

            if (wireEl) {
              wireEl.style.opacity = String(Math.max(0, (1 - rawT) * 0.9).toFixed(2));
              wireEl.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
              wireEl.style.width = `${width.toFixed(1)}px`;
              wireEl.style.height = `${height.toFixed(1)}px`;
            }

            if (cursorEl) {
              cursorEl.style.opacity = "1";
              cursorEl.style.transform = `translate3d(${clampCursorX(cursor.x).toFixed(1)}px, ${cursor.y.toFixed(1)}px, 0) scale(1)`;
            }

            if (rawT >= 1) {
              finalizeElement(meta);
              cursor.busy = false;
              cursor.target = null;
              cursor.idleTime = 0;
              if (wireEl) wireEl.style.opacity = "0";
              if (wipeEl) wipeEl.style.opacity = "0";
            }
          }
        }
      } else if (state.paused) {
        // Keep current active count displayed while paused
        activeCount = cursorsRef.current.reduce((acc, c) => acc + (c.busy ? 1 : 0), 0);
      }

      if (activeCount !== state.lastActiveCount) {
        state.lastActiveCount = activeCount;
        setActiveCursorCount(activeCount);
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("wheel", stopTourOnUserInput);
      window.removeEventListener("touchstart", stopTourOnUserInput);
      window.removeEventListener("suhail:rescan", handleRescan);
      window.removeEventListener("pointermove", handleGlassPointerMove);
      window.removeEventListener("wheel", handleWheel);
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("scroll", syncNativeScroll);
    };
  }, [hideSlotVisuals]);

  // If animations toggled off or reduced motion enabled, settle everything cleanly
  useEffect(() => {
    if (!animationsEnabled || reducedMotion) {
      completeAllRef.current?.();
    }
  }, [animationsEnabled, reducedMotion]);

  const handleToggleTour = useCallback(() => {
    setPaused(false);
    setTouring((prev) => {
      if (!prev) {
        // If near the very bottom when starting tour, hop smoothly back to top
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (window.scrollY > maxScroll - 120) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
      return !prev;
    });
  }, []);

  const handleReplay = useCallback(() => {
    setPaused(false);
    setTouring(false);
    setAnimationsEnabled(true);
    window.scrollTo({ top: 0, behavior: "auto" });
    window.setTimeout(() => {
      resetAllRef.current?.();
    }, 60);
  }, []);

  const handleToggleAnimations = useCallback(() => {
    setAnimationsEnabled((prev) => {
      const next = !prev;
      if (next && !reducedMotion) {
        setPaused(false);
        window.setTimeout(() => resetAllRef.current?.(), 40);
      } else {
        completeAllRef.current?.();
      }
      return next;
    });
  }, [reducedMotion]);

  const handleTogglePause = useCallback(() => {
    setPaused((prev) => !prev);
  }, []);

  // Keyboard shortcuts: T (Tour), A (Animations), P (Pause)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === "t") {
        e.preventDefault();
        handleToggleTour();
      } else if (key === "a") {
        e.preventDefault();
        handleToggleAnimations();
      } else if (key === "p") {
        e.preventDefault();
        handleTogglePause();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleToggleTour, handleToggleAnimations, handleTogglePause]);

  return (
    <>
      {!loaderDone && (
        <RenderLoader
          reducedMotion={reducedMotion}
          onComplete={() => setLoaderDone(true)}
        />
      )}

      {/* Shiny drifting liquid crimson backdrop */}
      <div className="liquid-bg" aria-hidden="true">
        <div className="liquid-orb liquid-orb-1" />
        <div className="liquid-orb liquid-orb-2" />
        <div className="liquid-orb liquid-orb-3" />
      </div>

      {/* Atmospheric film grain & subtle vignette */}
      <div className="cinema-vignette" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {/* Top NLE timecode + interactive timeline scrubber */}
      <TopTimeline
        timecodeRef={timecodeRef}
        progressBarRef={progressBarRef}
        playheadRef={playheadRef}
      />

      {/* Page content */}
      <main id="top" className="relative z-10 pb-24">
        {children}
      </main>

      {/* Reusable GPU-composited cursor swarm, wireframes, and cut-wipe scanlines */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
        {PERSONAS.map((persona, i) => (
          <div key={persona.name}>
            {/* Dragged wireframe marquee box */}
            <div
              ref={(el) => {
                wireframeElsRef.current[i] = el;
              }}
              className="fixed top-0 left-0 opacity-0"
              style={{
                border: `1px dashed ${persona.color}`,
                backgroundColor: "rgba(18, 2, 5, 0.14)",
                boxShadow: `0 0 18px ${persona.glow}`,
              }}
            >
              {/* Four corner anchor handles */}
              <span
                className="absolute -top-1 -left-1 h-2 w-2 bg-[#f5f0ec]"
                style={{ border: `1px solid ${persona.color}` }}
              />
              <span
                className="absolute -top-1 -right-1 h-2 w-2 bg-[#f5f0ec]"
                style={{ border: `1px solid ${persona.color}` }}
              />
              <span
                className="absolute -bottom-1 -left-1 h-2 w-2 bg-[#f5f0ec]"
                style={{ border: `1px solid ${persona.color}` }}
              />
              <span
                className="absolute -right-1 -bottom-1 h-2 w-2 bg-[#f5f0ec]"
                style={{ border: `1px solid ${persona.color}` }}
              />
              {/* Dimension readout tag */}
              <span
                ref={(el) => {
                  wireSizeElsRef.current[i] = el;
                }}
                className="absolute -top-5 left-0 px-1 py-0.5 font-mono text-[9px] font-medium leading-none tracking-[0.06em] text-[#0e0204]"
                style={{ backgroundColor: persona.color }}
              >
                0×0
              </span>
            </div>

            {/* Leading crimson scanline for wipe reveals */}
            <div
              ref={(el) => {
                wipeLineElsRef.current[i] = el;
              }}
              className="fixed top-0 left-0 w-[2px] opacity-0"
              style={{
                backgroundColor: persona.color,
                boxShadow: `0 0 16px 2px ${persona.glow}`,
              }}
            />

            {/* Editor-style cursor pointer + role badge */}
            <div
              ref={(el) => {
                cursorElsRef.current[i] = el;
              }}
              className="fixed top-0 left-0 flex items-start gap-0.5 opacity-0"
              style={{ willChange: "transform, opacity" }}
            >
              <svg
                width="16"
                height="20"
                viewBox="0 0 16 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ filter: `drop-shadow(0 2px 6px rgba(0,0,0,0.65))` }}
              >
                <path
                  d="M1 1L14.5 10.5L8.2 11.8L5.2 18.2L1 1Z"
                  fill={persona.color}
                  stroke="#0e0204"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="mt-3 px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none tracking-[0.12em] text-[#0e0204] shadow-md"
                style={{ backgroundColor: persona.color }}
              >
                {persona.name}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Floating bottom dock */}
      <BottomDock
        touring={touring}
        animationsEnabled={animationsEnabled}
        paused={paused}
        activeCursorCount={activeCursorCount}
        maxCursors={maxCursors}
        onToggleTour={handleToggleTour}
        onToggleAnimations={handleToggleAnimations}
        onTogglePause={handleTogglePause}
        onReplay={handleReplay}
      />
    </>
  );
}
