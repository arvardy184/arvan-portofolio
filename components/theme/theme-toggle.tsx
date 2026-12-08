"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { triggerLampThemeSwitch } from "@/lib/lamp-transition";
import {
  playLampPullClick,
  playLampReleaseClack,
} from "@/lib/tactile-sound";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <span
        className="inline-flex h-7 w-16 items-center justify-center rounded-full border border-rule bg-paper font-mono text-xs text-faint"
        aria-hidden="true"
      >
        &nbsp;
      </span>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={() => {
        playLampPullClick();
        window.setTimeout(() => playLampReleaseClack(), 95);
        triggerLampThemeSwitch({
          isCurrentlyDark: isDark,
          setTheme,
          originEl: btnRef.current,
        });
      }}
      className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper px-2.5 py-1 font-mono text-xs text-ink hover:border-orange transition-colors cursor-pointer"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
    >
      <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
