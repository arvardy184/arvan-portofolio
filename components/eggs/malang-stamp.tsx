"use client";

import { useEffect, useState } from "react";

const SECRET = "malang";

export function MalangStamp() {
  const [visible, setVisible] = useState(true);
  const [tilted, setTilted] = useState(false);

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
      {/* Desktop: stays visible cleanly in the open right margin */}
      <button
        type="button"
        onClick={() => setTilted((prev) => !prev)}
        aria-label="Malang postmark stamp"
        className={[
          "hidden md:flex absolute top-11 right-9 z-20 h-24 w-24 flex-col items-center justify-center rounded-full border border-dashed border-orange bg-orange-soft p-2 text-center font-mono text-xs text-orange cursor-pointer transition-transform duration-200",
          tilted ? "-rotate-[6deg]" : "rotate-[8deg]",
        ].join(" ")}
      >
        <span>MLG · IDN</span>
        <span className="my-0.5">07°58&apos;S</span>
        <span className="opacity-80">112°37&apos;E</span>
      </button>

      {/* Mobile: renders inline below header so it never overlaps location text */}
      <div
        aria-label="Malang postmark stamp"
        className="md:hidden mb-4 flex w-fit items-center gap-2 rounded-full border border-dashed border-orange bg-orange-soft px-3.5 py-1 font-mono text-xs text-orange"
      >
        <span>MLG · IDN · 07°58&apos;S 112°37&apos;E</span>
      </div>
    </>
  );
}
