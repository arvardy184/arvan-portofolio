import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { getPublishedMemories } from "@/lib/memories";
import { getPublishedWorkbench, getWorkbenchBySlug } from "@/lib/workbench";

export function generateStaticParams() {
  return getPublishedWorkbench().map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getWorkbenchBySlug(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `/work/${item.id}/` },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getWorkbenchBySlug(slug);
  if (!item) notFound();

  const hasMemories = getPublishedMemories().length > 0;

  return (
    <div className="mx-auto max-w-[920px] px-5 md:px-9 pt-6 md:pt-12 pb-16 md:pb-24">
      <SiteHeader hasMemories={hasMemories} />

      <main id="main-content" className="max-w-[640px]">
        <p className="mb-6">
          <Link href="/#workbench" className="prose-link font-mono text-xs text-sub">
            ← Workbench
          </Link>
        </p>

        <header className="space-y-2 pb-6 border-b border-rule">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
              {item.title}
            </h1>
            {item.stageLabel && (
              <span
                className={
                  item.stageLabel === "Production"
                    ? "font-mono text-xs text-orange"
                    : "font-mono text-xs text-faint"
                }
              >
                {item.stageLabel}
              </span>
            )}
          </div>
          <p className="font-mono text-xs text-sub">
            {item.role} · {item.employer} · {item.period}
          </p>
        </header>

        <div className="mt-6 space-y-4 font-sans text-[15.5px] leading-[1.76] text-ink">
          <p className="m-0">{item.summary}</p>
          {item.body.map((paragraph, i) => (
            <p key={i} className="m-0 text-sub">
              {paragraph}
            </p>
          ))}
        </div>

        {item.detail && (
          <section className="mt-8 pt-6 border-t border-rule space-y-2">
            <h2 className="font-serif text-lg font-medium text-ink">
              {item.detail.title}
            </h2>
            <p className="m-0 font-serif text-base leading-[1.74] text-sub">
              {item.detail.body}
            </p>
          </section>
        )}

        {item.media.length > 0 && (
          <section className="mt-8 space-y-4">
            {item.media.map((img) => (
              <figure
                key={img.src}
                className="m-0 overflow-hidden rounded-xl border border-rule bg-paper p-2"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  className="block h-auto w-full rounded-lg"
                />
              </figure>
            ))}
          </section>
        )}

        <footer className="mt-8 pt-6 border-t border-rule space-y-2 font-mono text-xs text-faint">
          {item.technologies.length > 0 && (
            <p className="m-0">Technologies: {item.technologies.join(", ")}</p>
          )}
          {item.sourceNote && <p className="m-0">{item.sourceNote}</p>}
          {item.links.length > 0 && (
            <div className="flex flex-wrap gap-4 pt-1">
              {item.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="prose-link text-ink"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          )}
        </footer>
      </main>

      <SiteFooter />
    </div>
  );
}
