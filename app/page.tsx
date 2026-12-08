import { CommonplaceSection } from "@/components/commonplace/commonplace-section";
import { MalangStamp } from "@/components/eggs/malang-stamp";
import { PersonalLetter } from "@/components/home/personal-letter";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { MemoriesScrapbook } from "@/components/memories/memories-scrapbook";
import { WorkbenchSection } from "@/components/workbench/workbench-section";
import { getPublishedNotes, getPublishedTil } from "@/lib/content";
import { getFeaturedMemories, getPublishedMemories } from "@/lib/memories";
import { getBuildTimeNow } from "@/lib/now-build";
import { getPublishedWorkbench } from "@/lib/workbench";

export default async function HomePage() {
  const [initialNow, publishedMemories, workbench, notes, tils] =
    await Promise.all([
      getBuildTimeNow(),
      Promise.resolve(getPublishedMemories()),
      Promise.resolve(getPublishedWorkbench()),
      Promise.resolve(getPublishedNotes()),
      Promise.resolve(getPublishedTil()),
    ]);

  const featuredMemories = getFeaturedMemories(publishedMemories, 3);

  return (
    <div className="relative mx-auto max-w-[920px] px-5 md:px-9 pt-6 md:pt-12 pb-16 md:pb-24">
      <div className="settle-item settle-1">
        <SiteHeader
          initialNow={initialNow}
          hasMemories={publishedMemories.length > 0}
          isHome
        />
      </div>

      <MalangStamp />

      <main id="main-content">
        <div className="settle-item settle-2">
          <PersonalLetter />
        </div>

        {featuredMemories.length > 0 && (
          <div className="settle-item settle-3">
            <MemoriesScrapbook items={featuredMemories} />
          </div>
        )}

        <div className="settle-item settle-4">
          <WorkbenchSection items={workbench} />
        </div>

        <div className="settle-item settle-5">
          <CommonplaceSection
            notes={notes}
            tils={tils}
            initialNow={initialNow}
          />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
