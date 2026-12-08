"use client";

import Link from "next/link";
import { MalangClock } from "@/components/eggs/malang-clock";
import { NowTrace, type NowData } from "@/components/home/now-trace";
import { useNow } from "@/components/home/use-now";
import { SoundToggle } from "@/components/theme/sound-toggle";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { siteProfile } from "@/lib/profile";

type SiteHeaderProps = {
  initialNow?: NowData;
  hasMemories?: boolean;
  isHome?: boolean;
};

export function SiteHeader({
  initialNow,
  hasMemories = false,
  isHome = false,
}: SiteHeaderProps) {
  const liveNow = useNow(initialNow ?? {});

  return (
    <header className="max-w-[540px] mb-6 md:mb-9">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {isHome ? (
          <h1 className="font-pixel text-lg sm:text-xl font-normal uppercase tracking-[0.04em] text-ink">
            {siteProfile.name}
          </h1>
        ) : (
          <Link
            href="/"
            className="font-pixel text-lg sm:text-xl font-normal uppercase tracking-[0.04em] text-ink hover:text-orange transition-colors"
          >
            {siteProfile.name}
          </Link>
        )}

        <div className="flex items-center gap-2">
          <MalangClock />
          <ThemeToggle />
          <SoundToggle />
        </div>
      </div>

      <nav
        aria-label="Primary"
        className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-sub"
      >
        {hasMemories && (
          <Link href={isHome ? "#memories" : "/memories/"} className="prose-link">
            Memories
          </Link>
        )}
        <Link href={isHome ? "#workbench" : "/#workbench"} className="prose-link">
          Workbench
        </Link>
        <Link
          href={isHome ? "#commonplace" : "/#commonplace"}
          className="prose-link"
        >
          Commonplace
        </Link>
        <Link href="/notes/" className="prose-link">
          Notes
        </Link>
        <Link href="/now/" className="prose-link">
          Now
        </Link>
        {siteProfile.resumeUrl && (
          <a
            href={siteProfile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="prose-link"
          >
            Résumé ↗
          </a>
        )}
      </nav>

      {isHome && <NowTrace data={liveNow} />}
    </header>
  );
}
