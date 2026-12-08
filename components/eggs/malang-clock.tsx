"use client";

import { useEffect, useState } from "react";
import {
  formatMalangTime,
  getMalangSkyPhase,
  type MalangSkyPhase,
} from "@/lib/local-time";
import { siteProfile } from "@/lib/profile";
import { playMechanicalClick } from "@/lib/tactile-sound";

export function MalangClock() {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [timeLabel, setTimeLabel] = useState<string>("");
  const [sky, setSky] = useState<MalangSkyPhase | null>(null);

  useEffect(() => {
    setSky(getMalangSkyPhase(new Date()));
  }, []);

  function handleClick() {
    playMechanicalClick(940);
    const next = ((step + 1) % 3) as 0 | 1 | 2;
    const now = new Date();
    setSky(getMalangSkyPhase(now));
    if (next === 1) {
      setTimeLabel(`${formatMalangTime(now)}`);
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
      className="inline-flex items-center gap-2 rounded-full border border-rule bg-paper px-2.5 py-1 font-mono text-xs text-sub hover:border-orange transition-colors cursor-pointer"
      title={
        sky
          ? `Malang sky: ${sky.phase} · click for local time`
          : "Local time in Malang"
      }
      aria-live="polite"
    >
      {sky ? (
        <span
          aria-hidden="true"
          style={{ background: sky.skyGradient }}
          className="relative inline-block h-3.5 w-6 overflow-hidden rounded-[3px] border border-rule shrink-0"
        >
          <span
            style={{
              backgroundColor: sky.orbColor,
              left: `${sky.orbX}px`,
              top: `${sky.orbY}px`,
            }}
            className="absolute h-[5px] w-[5px] rounded-full"
          />
        </span>
      ) : (
        <span className="live-dot" aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
}
