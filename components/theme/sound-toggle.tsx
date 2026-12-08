"use client";

import { useEffect, useState } from "react";
import {
  isTactileSoundEnabled,
  playMechanicalClick,
  setTactileSoundEnabled,
} from "@/lib/tactile-sound";

export function SoundToggle() {
  const [mounted, setMounted] = useState(false);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    setMounted(true);
    setEnabled(isTactileSoundEnabled());
  }, []);

  if (!mounted) {
    return (
      <span
        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-rule bg-paper font-mono text-xs text-faint"
        aria-hidden="true"
      >
        &nbsp;
      </span>
    );
  }

  function handleToggle() {
    const next = !enabled;
    setTactileSoundEnabled(next);
    setEnabled(next);
    if (next) {
      playMechanicalClick(1040);
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={enabled ? "Mute tactile sounds" : "Enable tactile sounds"}
      aria-pressed={enabled}
      title={enabled ? "Tactile sound: on" : "Tactile sound: muted"}
      className={[
        "inline-flex h-7 w-7 items-center justify-center rounded-full border bg-paper font-mono text-xs transition-colors cursor-pointer p-0",
        enabled
          ? "border-rule text-ink hover:border-orange"
          : "border-rule text-faint opacity-60 hover:opacity-100",
      ].join(" ")}
    >
      <span aria-hidden="true">{enabled ? "♪" : "×"}</span>
    </button>
  );
}
