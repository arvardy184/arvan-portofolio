import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { MemoryPrint } from "@/components/memories/memory-print";
import { getPublishedMemories, groupMemoriesByYear } from "@/lib/memories";

export const metadata: Metadata = {
  title: "Memories",
  description:
    "A chronological archive of ordinary days, places, milestones, and personal artifacts.",
  alternates: { canonical: "/memories/" },
};

export default function MemoriesPage() {
  const published = getPublishedMemories();
  const grouped = groupMemoriesByYear(published);

  return (
    <div className="mx-auto max-w-[920px] px-5 md:px-9 pt-6 md:pt-12 pb-16 md:pb-24">
      <SiteHeader hasMemories={published.length > 0} />

      <main id="main-content" className="max-w-[820px]">
        <div className="mb-8 space-y-2">
          <h1 className="font-serif text-2xl font-medium text-ink">Memories</h1>
          <p className="text-sm text-sub max-w-[54ch] leading-relaxed">
            Photographs and personal artifacts kept in original color—ordinary
            days, milestones, and places worth remembering.
          </p>
        </div>

        {grouped.length === 0 ? (
          <div className="memories-mat px-6 py-10 text-sm text-sub">
            <p className="m-0">No memories have been published yet.</p>
            <p className="mt-3 mb-0">
              <Link href="/" className="prose-link font-mono text-xs">
                ← Back home
              </Link>
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {grouped.map(({ year, items }) => (
              <section key={year} aria-labelledby={`year-${year}`}>
                <h2
                  id={`year-${year}`}
                  className="mb-4 font-mono text-xs uppercase tracking-wider text-faint"
                >
                  {year}
                </h2>
                <div className="memories-mat p-5 md:p-7">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start">
                    {items.map((item) => (
                      <MemoryPrint key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
