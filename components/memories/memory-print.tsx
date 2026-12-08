"use client";

import { useState, type PointerEvent as ReactPointerEvent } from "react";
import type { MemoryItem } from "@/data/memories";
import { formatMemoryDate } from "@/lib/memories";
import { playPaperBrush } from "@/lib/tactile-sound";

type MemoryPrintProps = {
  item: MemoryItem;
  baseRotation?: number;
  enableDesktopDrag?: boolean;
  offset?: { x: number; y: number };
  zIndex?: number;
  onDragChange?: (id: string, offset: { x: number; y: number }) => void;
  onBringToFront?: (id: string) => void;
};

export function MemoryPrint({
  item,
  baseRotation = 0,
  enableDesktopDrag = false,
  offset = { x: 0, y: 0 },
  zIndex,
  onDragChange,
  onBringToFront,
}: MemoryPrintProps) {
  const [flipped, setFlipped] = useState(false);
  const [dragOrigin, setDragOrigin] = useState<{ x: number; y: number } | null>(
    null
  );
  const [tiltTransform, setTiltTransform] = useState<string>("");

  const hasReverse = Boolean(item.story || item.place || item.date);

  function isDesktopFinePointer(): boolean {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth >= 768 &&
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function canDragNow(): boolean {
    return enableDesktopDrag && isDesktopFinePointer();
  }

  function handlePointerDown(e: ReactPointerEvent<HTMLElement>) {
    if (!canDragNow()) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    onBringToFront?.(item.id);
    setDragOrigin({ x: e.clientX - offset.x, y: e.clientY - offset.y });
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: ReactPointerEvent<HTMLElement>) {
    if (dragOrigin) {
      const x = Math.max(-90, Math.min(90, e.clientX - dragOrigin.x));
      const y = Math.max(-45, Math.min(45, e.clientY - dragOrigin.y));
      onDragChange?.(item.id, { x, y });
      return;
    }

    if (isDesktopFinePointer()) {
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rx = (-py * 6.5).toFixed(2);
        const ry = (px * 7.5).toFixed(2);
        setTiltTransform(`translateY(-3px) rotateX(${rx}deg) rotateY(${ry}deg)`);
      }
    }
  }

  function handlePointerUp() {
    if (dragOrigin) setDragOrigin(null);
  }

  function handlePointerLeave() {
    if (!dragOrigin && tiltTransform) {
      setTiltTransform("");
    }
  }

  const transformStyle =
    offset.x !== 0 || offset.y !== 0 || baseRotation !== 0
      ? {
          transform: `translate(${offset.x}px, ${offset.y}px) rotate(${baseRotation}deg)`,
          zIndex,
        }
      : { zIndex };

  return (
    <article
      style={transformStyle}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      onDoubleClick={() => {
        if (hasReverse && canDragNow()) setFlipped((prev) => !prev);
      }}
      className={[
        "print-perspective relative",
        enableDesktopDrag
          ? "md:cursor-grab md:active:cursor-grabbing md:select-none"
          : "",
      ].join(" ")}
    >
      <div
        className="print-tilt rounded-xl"
        style={tiltTransform ? { transform: tiltTransform } : undefined}
      >
        <div className="print-inner" data-flipped={flipped ? "true" : "false"}>
          {/* Front: full-color photograph or artifact — never grayscale */}
          <div className="print-face rounded-xl border border-rule bg-paper p-2.5 pb-3 shadow-sm">
            <div className="overflow-hidden rounded-lg bg-mat">
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="block h-auto w-full object-cover"
              />
            </div>

            <div className="mt-2.5 px-1 flex items-baseline justify-between gap-3">
              <p className="m-0 font-hand text-lg text-ink leading-snug">
                {item.caption}
              </p>
              {hasReverse && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    playPaperBrush();
                    setFlipped(true);
                  }}
                  aria-label={`Flip ${item.caption} to read the back`}
                  aria-pressed={flipped}
                  className="shrink-0 bg-transparent border-0 py-1 px-1 font-mono text-xs text-orange hover:underline cursor-pointer"
                >
                  Flip ↻
                </button>
              )}
            </div>
          </div>

          {/* Reverse: real story, place, and date */}
          {hasReverse && (
            <div
              aria-hidden={!flipped}
              className="print-face print-back flex flex-col justify-between rounded-xl border border-rule bg-paper p-4 sm:p-5 shadow-sm"
            >
              <div className="flex items-center justify-between font-mono text-xs text-faint">
                <span className="capitalize">{item.kind}</span>
                <button
                  type="button"
                  tabIndex={flipped ? 0 : -1}
                  onClick={(e) => {
                    e.stopPropagation();
                    playPaperBrush();
                    setFlipped(false);
                  }}
                  aria-label={`Flip ${item.caption} back to front`}
                  className="bg-transparent border-0 py-1 px-1 font-mono text-xs text-orange hover:underline cursor-pointer"
                >
                  Front ↺
                </button>
              </div>

              <p className="my-auto py-3 font-hand text-xl text-ink leading-snug">
                {item.story ?? item.caption}
              </p>

              <div className="flex items-center justify-between gap-3 border-t border-rule pt-2 font-mono text-xs text-faint">
                <span>{item.place ?? ""}</span>
                <span>{formatMemoryDate(item.date)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
