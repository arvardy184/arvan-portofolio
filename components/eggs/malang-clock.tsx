"use client";

import { useState } from "react";
import { formatMalangTime } from "@/lib/local-time";
import { siteProfile } from "@/lib/profile";

export function MalangClock() {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [timeLabel, setTimeLabel] = useState<string>("");

  function handleClick() {
    const next = ((step + 1) % 3) as 0 | 1 | 2;
    if (next === 1) {
      setTimeLabel(formatMalangTime(new Date()));
    }
    setStep(next);
  }

  const label =
    step === 1
      ? timeLabel
      : step === 2
        ? siteProfile.coordinates
        : siteProfile.location;

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-2 font-mono text-xs text-sub bg-transparent border-0 p-0 cursor-pointer hover:underline underline-offset-4"
      title="Local time in Malang"
      aria-live="polite"
    >
      <span className="live-dot" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
