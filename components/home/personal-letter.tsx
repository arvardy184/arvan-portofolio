"use client";

import { useEffect, useState } from "react";
import { siteProfile } from "@/lib/profile";

function InkStroke() {
  return (
    <svg
      className="ink-stroke"
      viewBox="0 0 100 6"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path className="base-line" d="M1 4.2 Q 50 2.5 99 4.4" />
      <path className="draw-line" d="M1 4.2 Q 48 1.8 99 4.2" />
    </svg>
  );
}

export function PersonalLetter() {
  // Notes are ON by default on both desktop and mobile
  const [activeNote, setActiveNote] = useState<string | null>("okejek");
  const [desktopHover, setDesktopHover] = useState<string>("okejek");
  const [showAnnotations, setShowAnnotations] = useState(true);

  const hasLetterAnnotation = Boolean(siteProfile.authorAnnotations.letter);

  useEffect(() => {
    if (!hasLetterAnnotation) return;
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
      if (e.key.toLowerCase() === "p" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setShowAnnotations((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hasLetterAnnotation]);

  function handleAnchorClick(id: string) {
    setDesktopHover(id);
    setActiveNote((prev) => (prev === id ? null : id));
  }

  const effectiveDesktopActive = activeNote ?? desktopHover;

  return (
    <section
      aria-label="Introduction"
      className="grid grid-cols-1 gap-3.5 md:grid-cols-[minmax(0,540px)_260px] md:gap-12 md:items-start"
    >
      <div className="font-sans font-normal text-[15.5px] leading-[1.76] space-y-3.5 text-ink">
        <p>
          I&apos;m Arvan, based in Indonesia. I build software, mostly mobile
          apps like{" "}
          <button
            type="button"
            onClick={() => handleAnchorClick("okejek")}
            onMouseEnter={() => setDesktopHover("okejek")}
            aria-expanded={activeNote === "okejek"}
            aria-controls="sidenote-okejek"
            data-selected={effectiveDesktopActive === "okejek"}
            className="ink-anchor bg-transparent border-0 p-0 font-inherit cursor-pointer"
          >
            Okejek
            <sup className="font-mono text-[11px] text-orange ml-0.5">1</sup>
            <InkStroke />
          </button>
          , along with backend work and applied AI.
        </p>

        <p>
          Outside of work, this is where I keep photographs from ordinary days,
          notes on what I&apos;m learning, and whatever I&apos;m{" "}
          <button
            type="button"
            onClick={() => handleAnchorClick("culture")}
            onMouseEnter={() => setDesktopHover("culture")}
            aria-expanded={activeNote === "culture"}
            aria-controls="sidenote-culture"
            data-selected={effectiveDesktopActive === "culture"}
            className="ink-anchor bg-transparent border-0 p-0 font-inherit cursor-pointer"
          >
            listening to or watching
            <sup className="font-mono text-[11px] text-faint ml-0.5">2</sup>
            <InkStroke />
          </button>{" "}
          lately.
        </p>
      </div>

      {/* Unboxed editorial margin notes with springy nudge */}
      <aside
        aria-label="Margin notes"
        className="space-y-3.5 font-sans text-xs leading-relaxed"
      >
        {siteProfile.sidenotes.map((note) => {
          const isMobileOpen = activeNote === note.id;
          const isDesktopActive = effectiveDesktopActive === note.id;

          return (
            <div
              key={note.id}
              id={`sidenote-${note.id}`}
              className={[
                "items-start gap-2.5 transition-all duration-200 ease-out",
                isMobileOpen ? "flex" : "hidden md:flex",
                isDesktopActive
                  ? "md:opacity-100 md:translate-x-1"
                  : "md:opacity-75 md:translate-x-0",
              ].join(" ")}
            >
              <span
                className={[
                  "mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border font-mono text-[11px] leading-none transition-colors",
                  isMobileOpen || isDesktopActive
                    ? "border-orange bg-orange text-paper"
                    : "border-rule text-faint",
                ].join(" ")}
              >
                {note.number}
              </span>

              <p className="m-0 flex-1 text-sub">
                {note.text}{" "}
                {note.link &&
                  (note.link.external ? (
                    <a
                      href={note.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="prose-link ml-0.5"
                    >
                      {note.link.label}
                    </a>
                  ) : (
                    <a href={note.link.href} className="prose-link ml-0.5">
                      {note.link.label}
                    </a>
                  ))}
              </p>

              <button
                type="button"
                onClick={() => setActiveNote(null)}
                aria-label={`Close note ${note.number}`}
                className="md:hidden shrink-0 bg-transparent border-0 p-0 font-mono text-xs text-faint cursor-pointer"
              >
                ×
              </button>
            </div>
          );
        })}

        {hasLetterAnnotation && showAnnotations && (
          <p className="pl-7 font-hand text-lg text-orange leading-snug -rotate-1">
            {siteProfile.authorAnnotations.letter}
          </p>
        )}
      </aside>
    </section>
  );
}
