export type LetterboxdItem = {
  label: string;
  href?: string;
};

function decodeXml(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim();
}

function extractTag(block: string, tag: string): string | undefined {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i");
  const match = block.match(re);
  if (!match?.[1]) return undefined;
  const cleaned = decodeXml(match[1]);
  return cleaned || undefined;
}

export function parseLetterboxdRss(xml: string): LetterboxdItem | null {
  if (!xml || typeof xml !== "string") return null;
  const itemMatch = xml.match(/<item>([\s\S]*?)<\/item>/i);
  if (!itemMatch?.[1]) return null;

  const itemBlock = itemMatch[1];
  const filmTitle = extractTag(itemBlock, "letterboxd:filmTitle");
  const filmYear = extractTag(itemBlock, "letterboxd:filmYear");
  const rawTitle = extractTag(itemBlock, "title");
  const href = extractTag(itemBlock, "link");

  const label = filmTitle
    ? filmYear
      ? `${filmTitle} (${filmYear})`
      : filmTitle
    : rawTitle;

  if (!label) return null;
  return { label, href };
}

export async function fetchLetterboxdLatest(
  rssUrl: string
): Promise<LetterboxdItem | null> {
  try {
    const res = await fetch(rssUrl, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const xml = await res.text();
    return parseLetterboxdRss(xml);
  } catch {
    return null;
  }
}
