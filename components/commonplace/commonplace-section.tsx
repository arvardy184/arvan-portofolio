import Link from "next/link";
import { works } from "@/data/collection";
import {
  formatEntryDate,
  type NoteEntry,
  type TilEntry,
} from "@/lib/content";
import { siteProfile } from "@/lib/profile";

type CommonplaceSectionProps = {
  notes: NoteEntry[];
  tils: TilEntry[];
};

export function CommonplaceSection({ notes, tils }: CommonplaceSectionProps) {
  const okejekNote = works.find((w) => w.id === "okejek")?.detail;
  const recentNotes = notes.slice(0, 3);
  const recentTils = tils.slice(0, 3);

  return (
    <section
      id="commonplace"
      aria-label="Commonplace"
      className="mt-10 md:mt-16 pt-7 md:pt-10 border-t border-rule max-w-[780px]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
        <h2 className="font-mono text-xs uppercase tracking-wider text-ink font-medium">
          Commonplace
        </h2>
        <span className="font-sans text-xs text-faint">
          Notes, books, films, music &amp; curiosities
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-9">
        {/* Left editorial serif reading column */}
        <div className="md:col-span-7 space-y-6">
          {okejekNote && (
            <article className="space-y-1.5">
              <div className="font-mono text-xs text-faint">
                Field note · Okejek
              </div>
              <h3 className="font-serif text-lg font-medium text-ink">
                {okejekNote.title}
              </h3>
              <p className="m-0 font-serif text-[15.5px] text-sub leading-[1.72]">
                {okejekNote.body}
              </p>
            </article>
          )}

          {recentNotes.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-rule">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs text-faint">Notes</span>
                <Link href="/notes/" className="prose-link font-mono text-xs text-sub">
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
                      className="prose-link font-serif text-[15.5px]"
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

          {recentTils.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-rule">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs text-faint">
                  Today I learned
                </span>
                <Link href="/til/" className="prose-link font-mono text-xs text-sub">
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
            <p className="m-0 text-sub">{siteProfile.exploring.join(", ")}.</p>
          </div>

          <div className="space-y-0.5">
            <div className="font-mono text-xs text-faint">Writing elsewhere</div>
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
    </section>
  );
}
