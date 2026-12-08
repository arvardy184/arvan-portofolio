"use client";

import { flushSync } from "react-dom";

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithVT = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

export type LampSwitchOptions = {
  isCurrentlyDark: boolean;
  setTheme: (next: "light" | "dark") => void;
  originEl?: HTMLElement | null;
};

export function computeLampMaxRadius(
  x: number,
  y: number,
  viewportW: number,
  viewportH: number
): number {
  const dx = Math.max(x, viewportW - x);
  const dy = Math.max(y, viewportH - y);
  return Math.ceil(Math.hypot(dx, dy));
}

export function triggerLampThemeSwitch({
  isCurrentlyDark,
  setTheme,
  originEl,
}: LampSwitchOptions): void {
  const nextTheme: "light" | "dark" = isCurrentlyDark ? "light" : "dark";
  const toDark = nextTheme === "dark";

  if (typeof window === "undefined" || typeof document === "undefined") {
    setTheme(nextTheme);
    return;
  }

  const root = document.documentElement;
  const vw = window.innerWidth || 1024;
  const vh = window.innerHeight || 768;

  // Determine exact lamp origin coordinates (defaults to top-right lamp corner)
  let x = vw - 40;
  let y = 52;
  if (originEl) {
    const rect = originEl.getBoundingClientRect();
    if (rect.width > 0 || rect.height > 0) {
      x = Math.round(rect.left + rect.width / 2);
      y = Math.round(rect.top + rect.height / 2);
    }
  }

  root.style.setProperty("--lamp-x", `${x}px`);
  root.style.setProperty("--lamp-y", `${y}px`);

  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
    setTheme(nextTheme);
    return;
  }

  // Trigger warm tungsten filament bloom overlay
  window.dispatchEvent(
    new CustomEvent("arvan:lamp-bloom", { detail: { x, y, toDark } })
  );

  const doc = document as DocumentWithVT;
  if (typeof doc.startViewTransition !== "function") {
    // Graceful smooth CSS transition fallback for browsers without View Transitions API
    root.classList.add("is-lamp-fading");
    setTheme(nextTheme);
    window.setTimeout(() => {
      root.classList.remove("is-lamp-fading");
    }, 460);
    return;
  }

  const maxRadius = computeLampMaxRadius(x, y, vw, vh);
  root.classList.add("is-lamp-vt");
  root.dataset.lampDir = toDark ? "to-dark" : "to-light";

  const transition = doc.startViewTransition(() => {
    flushSync(() => {
      setTheme(nextTheme);
    });
    // Ensure synchronous DOM class & color-scheme update for exact snapshot capture
    root.classList.toggle("dark", toDark);
    root.style.colorScheme = nextTheme;
  });

  transition.ready
    .then(() => {
      const expanding = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${maxRadius}px at ${x}px ${y}px)`,
      ];
      const keyframes = toDark ? [...expanding].reverse() : expanding;

      root.animate(
        { clipPath: keyframes },
        {
          duration: toDark ? 500 : 540,
          easing: toDark
            ? "cubic-bezier(0.4, 0, 0.2, 1)"
            : "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
          pseudoElement: toDark
            ? "::view-transition-old(root)"
            : "::view-transition-new(root)",
        }
      );
    })
    .catch(() => {
      // Ignore aborted view transitions on rapid double-pulls
    });

  transition.finished
    .catch(() => {})
    .finally(() => {
      root.classList.remove("is-lamp-vt");
      delete root.dataset.lampDir;
    });
}
