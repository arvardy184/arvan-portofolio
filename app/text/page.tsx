import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedNotes, getPublishedTil } from "@/lib/content";
import { getPublishedMemories } from "@/lib/memories";
import { getBuildTimeNow } from "@/lib/now-build";
import { renderPlainTextSite } from "@/lib/plain-text";
import { getPublishedWorkbench } from "@/lib/workbench";

export const metadata: Metadata = {
  title: "Plain text",
  description: "Plain-text representation of Arvan Yudhistia's personal website.",
  alternates: { canonical: "/text/" },
};

export default async function PlainTextPage() {
  const now = await getBuildTimeNow();
  const content = renderPlainTextSite({
    now,
    memories: getPublishedMemories(),
    workbench: getPublishedWorkbench(),
    notes: getPublishedNotes(),
    tils: getPublishedTil(),
  });

  return (
    <main
      id="main-content"
      className="mx-auto max-w-[660px] px-5 sm:px-8 pt-10 pb-20 font-mono text-[13px] leading-[1.76] text-ink"
    >
      <p className="mb-6">
        <Link href="/" className="prose-link text-xs text-sub">
          ← Standard view
        </Link>
      </p>
      <pre className="m-0 whitespace-pre-wrap font-mono text-[13px] leading-[1.76]">
        {content}
      </pre>
    </main>
  );
}
