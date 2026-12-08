"use client";

import Link from "next/link";
import { useState } from "react";
import type { MemoryItem } from "@/data/memories";
import { MemoryPrint } from "./memory-print";

const RESTING_ROTATIONS = [-0.9, 1.0, -0.6];

export function MemoriesScrapbook({ items }: { items: MemoryItem[] }) {
  const [offsets, setOffsets] = useState<
    Record<string, { x: number; y: number }>
  >({});
  const [zOrder, setZOrder] = useState<Record<string, number>>({});
  const [topZ, setTopZ] = useState(5);

  if (items.length === 0) {
    return null;
  }

  const hasMoved = Object.values(offsets).some((o) => o.x !== 0 || o.y !== 0);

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
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink font-medium">
              Memories
            </h2>
            <span className="font-sans text-xs text-sub">
              Ordinary days, places, and artifacts
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-sub">
            {hasMoved && (
              <button
                type="button"
                onClick={handleReset}
                className="bg-transparent border-0 p-0 text-orange underline cursor-pointer font-mono text-xs"
              >
                Reset
              </button>
            )}
            <Link href="/memories/" className="prose-link">
              All memories →
            </Link>
          </div>
        </div>

        <div
          className={
            items.length === 1
              ? "max-w-[460px]"
              : items.length === 2
                ? "grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-8 items-start"
                : "grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6 items-start"
          }
        >
          {items.map((item, idx) => (
            <div
              key={item.id}
              className={
                items.length === 2
                  ? idx === 0
                    ? "md:col-span-7"
                    : "md:col-span-5"
                  : undefined
              }
            >
              <MemoryPrint
                item={item}
                baseRotation={RESTING_ROTATIONS[idx % RESTING_ROTATIONS.length]}
                enableDesktopDrag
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
