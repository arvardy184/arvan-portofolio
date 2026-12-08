"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useTheme } from "next-themes";
import { playMechanicalClick } from "@/lib/tactile-sound";

const BASE_HEIGHT = 44;
const MAX_PULL = 44;
const TRIGGER_PULL = 18;

export function LampCord() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [cordHeight, setCordHeight] = useState(BASE_HEIGHT);
  const [dragging, setDragging] = useState(false);
  const startYRef = useRef(0);
  const pullDistRef = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  function flipTheme() {
    playMechanicalClick(720);
    const isDark = resolvedTheme === "dark";
    setTheme(isDark ? "light" : "dark");
  }

  function handleClick() {
    if (pullDistRef.current > 4) return;
    setCordHeight(BASE_HEIGHT + 22);
    window.setTimeout(() => {
      flipTheme();
      setCordHeight(BASE_HEIGHT);
    }, 140);
  }

  function handlePointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    setDragging(true);
    startYRef.current = e.clientY;
    pullDistRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    const dist = Math.max(0, Math.min(MAX_PULL, e.clientY - startYRef.current));
    pullDistRef.current = dist;
    setCordHeight(BASE_HEIGHT + dist);
  }

  function handlePointerUp() {
    if (!dragging) return;
    setDragging(false);
    const shouldToggle = pullDistRef.current >= TRIGGER_PULL;
    setCordHeight(BASE_HEIGHT);
    if (shouldToggle) {
      flipTheme();
    }
    window.setTimeout(() => {
      pullDistRef.current = 0;
    }, 50);
  }

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="fixed sm:absolute top-0 right-3.5 sm:right-8 z-30 flex flex-col items-center select-none touch-none cursor-grab active:cursor-grabbing group"
      title="Pull down or click to switch desk lamp (Light / Dark)"
    >
      <div
        style={{
          height: `${cordHeight}px`,
          transition: dragging
            ? "none"
            : "height 300ms cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
        className="w-[1.5px] bg-sub"
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={handleClick}
        aria-label={
          isDark
            ? "Pull desk lamp cord to switch to light theme"
            : "Pull desk lamp cord to switch to dark theme"
        }
        className="flex h-7 w-5 items-center justify-center rounded-full border border-rule bg-paper shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:border-orange cursor-pointer p-0"
      >
        <span className="h-2 w-2 rounded-full bg-orange" aria-hidden="true" />
      </button>
    </div>
  );
}
