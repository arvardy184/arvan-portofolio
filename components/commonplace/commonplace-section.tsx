"use client";

import Link from "next/link";
import { useState } from "react";
import type { NowData } from "@/components/home/now-trace";
import { useNow } from "@/components/home/use-now";
import { works } from "@/data/collection";
import {
  formatEntryDate,
  type NoteEntry,
  type TilEntry,
} from "@/lib/content";
import { siteProfile } from "@/lib/profile";
import { playPaperBrush } from "@/lib/tactile-sound";

type CommonplaceTab = "all" | "notes" | "cinema" | "books";

type CommonplaceSectionProps = {
  notes: NoteEntry[];
  tils: TilEntry[];
  initialNow?: NowData;
};

export function CommonplaceSection({
  notes,
  tils,
  initialNow,
}: CommonplaceSectionProps) {
  const liveNow = useNow(initialNow ?? {});
  const [activeTab, setActiveTab] = useState<CommonplaceTab>("all");

  const okejekNote = works.find((w) => w.id === "okejek")?.detail;
  const recentNotes = notes.slice(0, 3);
  const recentTils = tils.slice(0, 3);

  const hasCinema = Boolean(liveNow.watching?.label);
  const hasBooks = Boolean(liveNow.reading?.label);

  const tabs: Array<{ id: CommonplaceTab; label: string }> = [
    { id: "all", label: "All clippings" },
    { id: "notes", label: "Field notes" },
    ...(hasCinema ? [{ id: "cinema" as const, label: "Film stubs" }] : []),
    ...(hasBooks ? [{ id: "books" as const, label: "Reading slips" }] : []),
  ];

  function selectTab(tab: CommonplaceTab) {
    playPaperBrush();
    setActiveTab(tab);
  }

  const showNotes = activeTab === "all" || activeTab === "notes";
  const showCinema = (activeTab === "all" || activeTab === "cinema") && hasCinema;
  const showBooks = (activeTab === "all" || activeTab === "books") && hasBooks;

  return (
    <section
      id="commonplace"
      aria-label="Commonplace"
      className="mt-10 md:mt-16 pt-7 md:pt-10 border-t border-rule max-w-[780px]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-ink font-medium">
          Commonplace
        </h2>
        <span className="font-sans text-xs text-faint">
          Notes, books, films, music &amp; curiosities
        </span>
      </div>

      {/* Manila folder index tabs */}
      <div
        role="tablist"
        aria-label="Commonplace categories"
        className="flex flex-wrap gap-1.5 pl-2 font-mono text-xs"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            data-active={activeTab === tab.id ? "true" : "false"}
            onClick={() => selectTab(tab.id)}
            className="manila-tab"
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl rounded-tl-none border border-rule bg-mat p-5 md:p-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Left editorial serif reading column */}
          <div className="md:col-span-7 space-y-4">
            {showNotes && okejekNote && (
              <article className="rounded-xl border border-rule bg-paper p-4 space-y-1.5">
                <div className="font-mono text-xs text-faint">
                  Field note · Okejek
                </div>
                <h3 className="font-serif text-lg font-medium text-ink">
                  {okejekNote.title}
                </h3>
                <p className="m-0 font-serif text-[15px] text-sub leading-[1.72]">
                  {okejekNote.body}
                </p>
              </article>
            )}

            {showCinema && liveNow.watching && (
              <div className="ticket-stub px-5 py-3.5 flex items-center justify-between gap-3">
                <span className="ticket-notch-l" aria-hidden="true" />
                <span className="ticket-notch-r" aria-hidden="true" />
                <div className="space-y-0.5 min-w-0">
                  <div className="font-mono text-xs text-orange">
                    ADMIT ONE · LETTERBOXD
                  </div>
                  {liveNow.watching.href ? (
                    <a
                      href={liveNow.watching.href}
                      target="_blank"
                      rel="noreferrer"
                      className="prose-link block font-serif text-base font-medium truncate"
                    >
                      {liveNow.watching.label}
                    </a>
                  ) : (
                    <div className="font-serif text-base font-medium text-ink truncate">
                      {liveNow.watching.label}
                    </div>
                  )}
                </div>
                <div className="border-l border-dashed border-rule pl-3 font-mono text-xs text-faint text-right shrink-0">
                  <div>FILM</div>
                  <div>LOG</div>
                </div>
              </div>
            )}

            {showBooks && liveNow.reading && (
              <div className="rounded-xl border border-rule bg-paper p-4 space-y-1.5">
                <div className="font-mono text-xs text-faint">
                  STORYGRAPH · READING SLIP
                </div>
                <p className="m-0 font-serif italic text-sm text-ink leading-relaxed">
                  <span className="book-highlight">
                    {liveNow.reading.label}
                  </span>
                </p>
              </div>
            )}

            {showNotes && recentNotes.length > 0 && (
              <div className="rounded-xl border border-rule bg-paper p-4 space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-faint">Notes</span>
                  <Link
                    href="/notes/"
                    className="prose-link font-mono text-xs text-sub"
                  >
                    All notes →
                  </Link>
                </div>
                <ul className="m-0 list-none p-0 space-y-2">
                  {recentNotes.map((note) => (
                    <li
                      key={note.slug}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5"
                    >
                      <Link
                        href={`/notes/${note.slug}/`}
                        className="prose-link font-serif text-[15px]"
                      >
                        {note.title}
                      </Link>
                      <span className="font-mono text-xs text-faint">
                        {formatEntryDate(note.date)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {showNotes && recentTils.length > 0 && (
              <div className="rounded-xl border border-rule bg-paper p-4 space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-faint">
                    Today I learned
                  </span>
                  <Link
                    href="/til/"
                    className="prose-link font-mono text-xs text-sub"
                  >
                    All TIL →
                  </Link>
                </div>
                <ul className="m-0 list-none p-0 space-y-2">
                  {recentTils.map((entry) => (
                    <li
                      key={entry.slug}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5"
                    >
                      <Link
                        href={`/til/#${entry.slug}`}
                        className="prose-link font-serif text-[15px]"
                      >
                        {entry.title}
                      </Link>
                      <span className="font-mono text-xs text-faint">
                        {formatEntryDate(entry.date)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right quiet shelf & external writing */}
          <div className="md:col-span-5 md:border-l md:border-rule md:pl-6 space-y-4 font-sans text-sm">
            <div className="space-y-0.5">
              <div className="font-mono text-xs text-faint">Exploring</div>
              <p className="m-0 text-sub">
                {siteProfile.exploring.join(", ")}.
              </p>
            </div>

            <div className="space-y-0.5">
              <div className="font-mono text-xs text-faint">
                Writing elsewhere
              </div>
              <p className="m-0 text-sub">
                {siteProfile.writingElsewhere.map((link, idx) => (
                  <span key={link.href}>
                    {idx > 0 && <span className="text-faint mx-1.5">·</span>}
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="prose-link"
                    >
                      {link.label}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
