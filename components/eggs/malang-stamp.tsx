"use client";

import { useEffect, useState } from "react";
import { playStampThump } from "@/lib/tactile-sound";

const SECRET = "malang";

export function MalangStamp() {
  const [visible, setVisible] = useState(true);
  const [stampCount, setStampCount] = useState(0);

  useEffect(() => {
    let buffer = "";

    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-SECRET.length);
        if (buffer === SECRET) {
          setVisible((prev) => !prev);
          setStampCount((c) => c + 1);
          buffer = "";
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!visible) return null;

  return (
    <>
      {/* Desktop: rubber-stamp thud entrance & slow rotating coordinate ring on hover */}
      <button
        key={`desktop-stamp-${stampCount}`}
        type="button"
        onClick={() => {
          playStampThump();
          setStampCount((c) => c + 1);
        }}
        aria-label="Malang postmark stamp"
        title="Click to re-stamp"
        className="stamp-trigger stamp-thud hidden md:flex absolute top-14 right-20 z-20 h-24 w-24 flex-col items-center justify-center rounded-full bg-orange-soft p-2 text-center font-mono text-xs text-orange cursor-pointer border-0"
      >
        <svg
          className="stamp-ring absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="4 3"
            opacity="0.85"
          />
          <circle
            cx="50"
            cy="50"
            r="39"
            stroke="currentColor"
            strokeWidth="0.75"
            opacity="0.45"
          />
        </svg>
        <span className="font-medium tracking-wider">MLG · IDN</span>
        <span className="my-0.5">07°58&apos;S</span>
        <span className="opacity-80">112°37&apos;E</span>
      </button>

      {/* Mobile: renders inline below header so it never overlaps location text */}
      <button
        key={`mobile-stamp-${stampCount}`}
        type="button"
        onClick={() => {
          playStampThump();
          setStampCount((c) => c + 1);
        }}
        aria-label="Malang postmark stamp"
        className="stamp-thud md:hidden mb-4 flex w-fit items-center gap-2 rounded-full border border-dashed border-orange bg-orange-soft px-3.5 py-1 font-mono text-xs text-orange cursor-pointer"
      >
        <span>MLG · IDN · 07°58&apos;S 112°37&apos;E</span>
      </button>
    </>
  );
}
