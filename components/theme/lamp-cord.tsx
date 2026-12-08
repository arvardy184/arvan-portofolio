"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useTheme } from "next-themes";
import { triggerLampThemeSwitch } from "@/lib/lamp-transition";
import {
  playLampPullClick,
  playLampReleaseClack,
} from "@/lib/tactile-sound";

const BASE_HEIGHT = 44;
const MAX_PULL = 46;
const TRIGGER_PULL = 18;

export function LampCord() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [cordHeight, setCordHeight] = useState(BASE_HEIGHT);
  const [dragging, setDragging] = useState(false);
  const [armed, setArmed] = useState(false);
  const [swayCount, setSwayCount] = useState(0);

  const knobRef = useRef<HTMLButtonElement | null>(null);
  const startYRef = useRef(0);
  const pullDistRef = useRef(0);
  const latchedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  function runSwitch() {
    const isDark = resolvedTheme === "dark";
    triggerLampThemeSwitch({
      isCurrentlyDark: isDark,
      setTheme,
      originEl: knobRef.current,
    });
  }

  function handleClick() {
    if (pullDistRef.current > 4) return;
    playLampPullClick();
    setArmed(true);
    setCordHeight(BASE_HEIGHT + 22);

    window.setTimeout(() => {
      playLampReleaseClack();
      setArmed(false);
      setCordHeight(BASE_HEIGHT);
      setSwayCount((c) => c + 1);
      runSwitch();
    }, 135);
  }

  function handlePointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    setDragging(true);
    startYRef.current = e.clientY;
    pullDistRef.current = 0;
    latchedRef.current = false;
    setArmed(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    const dist = Math.max(0, Math.min(MAX_PULL, e.clientY - startYRef.current));
    pullDistRef.current = dist;
    setCordHeight(BASE_HEIGHT + dist);

    if (dist >= TRIGGER_PULL && !latchedRef.current) {
      latchedRef.current = true;
      setArmed(true);
      playLampPullClick();
    } else if (dist < TRIGGER_PULL && latchedRef.current) {
      latchedRef.current = false;
      setArmed(false);
    }
  }

  function handlePointerUp() {
    if (!dragging) return;
    setDragging(false);
    const shouldToggle = pullDistRef.current >= TRIGGER_PULL;
    setArmed(false);
    setCordHeight(BASE_HEIGHT);

    if (pullDistRef.current > 6) {
      playLampReleaseClack();
      setSwayCount((c) => c + 1);
    }

    if (shouldToggle) {
      runSwitch();
    }

    window.setTimeout(() => {
      pullDistRef.current = 0;
      latchedRef.current = false;
    }, 60);
  }

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <div
      key={`cord-sway-${swayCount}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className={[
        "fixed sm:absolute top-0 right-3.5 sm:right-8 z-30 flex flex-col items-center select-none touch-none cursor-grab active:cursor-grabbing group",
        swayCount > 0 ? "lamp-cord-sway" : "",
      ].join(" ")}
      title="Pull down or click to switch desk lamp (Light / Dark)"
    >
      <div
        style={{
          height: `${cordHeight}px`,
          transition: dragging
            ? "none"
            : "height 320ms cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
        className="w-[1.5px] bg-sub"
        aria-hidden="true"
      />
      <button
        ref={knobRef}
        type="button"
        onClick={handleClick}
        aria-label={
          isDark
            ? "Pull desk lamp cord to switch to light theme"
            : "Pull desk lamp cord to switch to dark theme"
        }
        className={[
          "flex h-7 w-5 items-center justify-center rounded-full border bg-paper shadow-sm transition-all duration-150 group-hover:scale-110 cursor-pointer p-0",
          armed ? "border-orange scale-110" : "border-rule group-hover:border-orange",
        ].join(" ")}
      >
        <span
          className={[
            "h-2 w-2 rounded-full bg-orange transition-transform duration-150",
            armed ? "scale-125" : "scale-100",
          ].join(" ")}
          style={
            armed ? { boxShadow: "0 0 8px var(--orange)" } : undefined
          }
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
