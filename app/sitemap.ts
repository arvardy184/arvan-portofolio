import type { MetadataRoute } from "next";
import { site } from "@/data/collection";
import { getPublishedNotes } from "@/lib/content";
import { getPublishedWorkbench } from "@/lib/workbench";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const works = getPublishedWorkbench();
  const notes = getPublishedNotes();

  const paths = [
    "/",
    "/memories/",
    "/now/",
    "/notes/",
    "/til/",
    "/text/",
    ...works.map((item) => `/work/${item.id}/`),
    ...notes.map((note) => `/notes/${note.slug}/`),
  ];

  return paths.map((p) => ({
    url: `${site.url}${p}`,
    priority: p === "/" ? 1 : 0.7,
  }));
}
