import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import {
  formatEntryDate,
  getNoteBySlug,
  getPublishedNotes,
} from "@/lib/content";
import { getPublishedMemories } from "@/lib/memories";

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug?: string[] }> {
  const published = getPublishedNotes();
  return [
    { slug: [] },
    ...published.map((note) => ({ slug: [note.slug] })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!slug || slug.length === 0) {
    return {
      title: "Notes",
      description: "Longer writing and essays by Arvan Yudhistia.",
      alternates: { canonical: "/notes/" },
    };
  }
  const note = getNoteBySlug(slug.join("/"));
  if (!note) return {};
  return {
    title: note.title,
    description: note.excerpt,
    alternates: { canonical: `/notes/${note.slug}/` },
  };
}

export default async function NotesRoutePage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const hasMemories = getPublishedMemories().length > 0;

  if (!slug || slug.length === 0) {
    const notes = getPublishedNotes();

    return (
      <div className="mx-auto max-w-[920px] px-5 md:px-9 pt-6 md:pt-12 pb-16 md:pb-24">
        <SiteHeader hasMemories={hasMemories} />

        <main id="main-content" className="max-w-[640px]">
          <h1 className="font-serif text-2xl font-medium text-ink">Notes</h1>

          {notes.length === 0 ? (
            <p className="mt-4 text-sm text-sub leading-relaxed">
              No notes published here yet. Older pieces live on{" "}
              <a
                href="https://substack.com/@arvardy"
                target="_blank"
                rel="noreferrer"
                className="prose-link"
              >
                Substack
              </a>{" "}
              and{" "}
              <a
                href="https://medium.com/@arvanardana1"
                target="_blank"
                rel="noreferrer"
                className="prose-link"
              >
                Medium
              </a>
              .
            </p>
          ) : (
            <ul className="mt-6 list-none p-0 divide-y divide-rule border-t border-b border-rule">
              {notes.map((note) => (
                <li key={note.slug} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <Link
                      href={`/notes/${note.slug}/`}
                      className="prose-link font-serif text-lg font-medium"
                    >
                      {note.title}
                    </Link>
                    <time
                      dateTime={note.date}
                      className="font-mono text-xs text-faint shrink-0"
                    >
                      {formatEntryDate(note.date)}
                    </time>
                  </div>
                  {note.excerpt && (
                    <p className="mt-1.5 mb-0 text-sm text-sub leading-relaxed">
                      {note.excerpt}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </main>

        <SiteFooter />
      </div>
    );
  }

  const note = getNoteBySlug(slug.join("/"));
  if (!note) notFound();

  return (
    <div className="mx-auto max-w-[920px] px-5 md:px-9 pt-6 md:pt-12 pb-16 md:pb-24">
      <SiteHeader hasMemories={hasMemories} />

      <main id="main-content" className="max-w-[640px]">
        <p className="mb-6">
          <Link href="/notes/" className="prose-link font-mono text-xs text-sub">
            ← Notes
          </Link>
        </p>

        <header className="space-y-2 pb-6 border-b border-rule">
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
            {note.title}
          </h1>
          <time
            dateTime={note.date}
            className="block font-mono text-xs text-faint"
          >
            {formatEntryDate(note.date)}
          </time>
        </header>

        <article
          className="editorial-prose mt-7 space-y-4"
          dangerouslySetInnerHTML={{ __html: note.body }}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
