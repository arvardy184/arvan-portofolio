import type { Metadata } from "next";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { formatEntryDate, getPublishedTil } from "@/lib/content";
import { getPublishedMemories } from "@/lib/memories";

export const metadata: Metadata = {
  title: "Today I learned",
  description: "Short technical and everyday notes read in place.",
  alternates: { canonical: "/til/" },
};

export default function TilPage() {
  const entries = getPublishedTil();
  const hasMemories = getPublishedMemories().length > 0;

  return (
    <div className="mx-auto max-w-[920px] px-5 md:px-9 pt-6 md:pt-12 pb-16 md:pb-24">
      <SiteHeader hasMemories={hasMemories} />

      <main id="main-content" className="max-w-[640px]">
        <h1 className="font-serif text-2xl font-medium text-ink">
          Today I learned
        </h1>

        {entries.length === 0 ? (
          <p className="mt-4 text-sm text-sub leading-relaxed">
            Short learning notes will collect here as they are written.
          </p>
        ) : (
          <div className="mt-7 divide-y divide-rule border-t border-b border-rule">
            {entries.map((entry) => (
              <article key={entry.slug} id={entry.slug} className="py-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3">
                  <h2 className="font-serif text-lg font-medium text-ink">
                    {entry.title}
                  </h2>
                  <time
                    dateTime={entry.date}
                    className="font-mono text-xs text-faint shrink-0"
                  >
                    {formatEntryDate(entry.date)}
                  </time>
                </div>
                <div
                  className="editorial-prose space-y-3"
                  dangerouslySetInnerHTML={{ __html: entry.body }}
                />
              </article>
            ))}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
