import type { Metadata } from "next";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { NowView } from "@/components/now/now-view";
import { getPublishedMemories } from "@/lib/memories";
import { getBuildTimeNow } from "@/lib/now-build";

export const metadata: Metadata = {
  title: "Now",
  description: "What Arvan Yudhistia is listening to, watching, and exploring lately.",
  alternates: { canonical: "/now/" },
};

export default async function NowPage() {
  const [initialNow, hasMemories] = await Promise.all([
    getBuildTimeNow(),
    Promise.resolve(getPublishedMemories().length > 0),
  ]);

  return (
    <div className="mx-auto max-w-[920px] px-5 md:px-9 pt-6 md:pt-12 pb-16 md:pb-24">
      <SiteHeader hasMemories={hasMemories} />

      <main id="main-content" className="max-w-[600px]">
        <header className="mb-8 space-y-2">
          <h1 className="font-serif text-2xl font-medium text-ink">Now</h1>
          <p className="m-0 text-sm text-sub leading-relaxed">
            A small snapshot of what is playing, what I watched recently, and
            what I&apos;m exploring from Malang, Indonesia.
          </p>
        </header>

        <NowView initial={initialNow} />
      </main>

      <SiteFooter />
    </div>
  );
}
