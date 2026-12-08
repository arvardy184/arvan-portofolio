"use client";

import Link from "next/link";
import { useState } from "react";
import type { MemoryItem } from "@/data/memories";
import { playPaperBrush } from "@/lib/tactile-sound";
import { MemoryPrint } from "./memory-print";

const RESTING_ROTATIONS = [-0.9, 1.0, -0.6];

export function MemoriesScrapbook({ items }: { items: MemoryItem[] }) {
  const canStack = items.length === 2 || items.length === 3;
  const [fanned, setFanned] = useState(!canStack);
  const [offsets, setOffsets] = useState<
    Record<string, { x: number; y: number }>
  >({});
  const [zOrder, setZOrder] = useState<Record<string, number>>({});
  const [, setTopZ] = useState(5);

  if (items.length === 0) {
    return null;
  }

  const hasMoved = Object.values(offsets).some((o) => o.x !== 0 || o.y !== 0);

  function handleToggleFan() {
    playPaperBrush();
    setFanned((prev) => {
      if (prev) {
        setOffsets({});
        setZOrder({});
      }
      return !prev;
    });
  }

  function handleDragChange(id: string, offset: { x: number; y: number }) {
    setOffsets((prev) => ({ ...prev, [id]: offset }));
  }

  function handleBringToFront(id: string) {
    setTopZ((prev) => {
      const next = prev + 1;
      setZOrder((z) => ({ ...z, [id]: next }));
      return next;
    });
  }

  function handleReset() {
    playPaperBrush();
    setOffsets({});
    setZOrder({});
  }

  return (
    <section
      id="memories"
      aria-label="Memories"
      className="mt-7 -mx-5 md:mt-12 md:mx-0"
    >
      <div className="memories-mat px-5 py-6 md:px-8 md:py-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink font-medium">
              Memories
            </h2>
            <span className="font-sans text-xs text-sub">
              Ordinary days, places, and artifacts
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-sub">
            {hasMoved && fanned && (
              <button
                type="button"
                onClick={handleReset}
                className="bg-transparent border-0 p-0 text-orange underline cursor-pointer font-mono text-xs"
              >
                Reset
              </button>
            )}
            {canStack && (
              <button
                type="button"
                onClick={handleToggleFan}
                aria-expanded={fanned}
                className="hidden md:inline-flex items-center rounded-full border border-rule bg-paper px-3 py-1 font-mono text-xs text-orange hover:border-orange shadow-sm cursor-pointer"
              >
                {fanned
                  ? "↺ Stack prints"
                  : `✦ Fan out stack (${items.length})`}
              </button>
            )}
            <Link href="/memories/" className="prose-link">
              All memories →
            </Link>
          </div>
        </div>

        <div
          data-count={String(items.length)}
          data-fanned={fanned ? "true" : "false"}
          onClick={() => {
            if (canStack && !fanned) handleToggleFan();
          }}
          className={[
            "memories-deck",
            items.length === 1
              ? "max-w-[460px]"
              : items.length === 2
                ? "grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7 items-start"
                : "grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6 items-start",
            canStack && !fanned ? "md:cursor-pointer" : "",
          ].join(" ")}
        >
          {items.map((item, idx) => (
            <div key={item.id} className={`deck-slot deck-slot-${idx} relative`}>
              <MemoryPrint
                item={item}
                baseRotation={
                  fanned
                    ? RESTING_ROTATIONS[idx % RESTING_ROTATIONS.length]
                    : 0
                }
                enableDesktopDrag={fanned}
                offset={offsets[item.id]}
                zIndex={zOrder[item.id]}
                onDragChange={handleDragChange}
                onBringToFront={handleBringToFront}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
