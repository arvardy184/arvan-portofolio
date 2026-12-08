import fs from "node:fs";
import path from "node:path";
import { Feed } from "feed";
import { site } from "../data/collection";

export type FeedSourceNote = {
  slug: string;
  title: string;
  date: string;
  excerpt?: string;
  body: string;
};

export function generateRssXml(entries: FeedSourceNote[]): string {
  const feed = new Feed({
    title: site.title,
    description: site.description,
    id: `${site.url}/`,
    link: `${site.url}/`,
    language: "en",
    copyright: `Arvan Yudhistia`,
    feedLinks: {
      rss2: `${site.url}/feed.xml`,
    },
  });

  for (const entry of entries) {
    const url = `${site.url}/notes/${entry.slug}/`;
    const date = new Date(entry.date);
    feed.addItem({
      title: entry.title,
      id: url,
      link: url,
      description: entry.excerpt ?? entry.title,
      content: entry.body,
      date: Number.isNaN(date.getTime()) ? new Date() : date,
    });
  }

  return feed.rss2();
}

function readVeliteNotes(): FeedSourceNote[] {
  const velitePath = path.resolve(process.cwd(), ".velite", "notes.json");
  if (!fs.existsSync(velitePath)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(velitePath, "utf8")) as Array<
      FeedSourceNote & { draft?: boolean }
    >;
    return raw
      .filter((n) => !n.draft)
      .sort((a, b) => b.date.localeCompare(a.date));
  } catch {
    return [];
  }
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]).endsWith(path.join("scripts", "build-feed.ts"));

if (isDirectRun) {
  const entries = readVeliteNotes();
  const xml = generateRssXml(entries);
  const outPath = path.resolve(process.cwd(), "public", "feed.xml");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, xml, "utf8");
  console.log(`Generated ${outPath} (${entries.length} item(s))`);
}
