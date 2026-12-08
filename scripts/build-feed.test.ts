import { describe, expect, it } from "vitest";
import { generateRssXml } from "./build-feed";

describe("generateRssXml", () => {
  it("generates valid RSS 2.0 XML containing notes titles and links", () => {
    const xml = generateRssXml([
      {
        slug: "first-note",
        title: "First Note",
        date: "2026-06-01T00:00:00.000Z",
        excerpt: "Short summary",
        body: "<p>Body one</p>",
      },
      {
        slug: "second-note",
        title: "Second Note",
        date: "2026-07-02T00:00:00.000Z",
        body: "<p>Body two</p>",
      },
    ]);

    expect(xml).toContain("<rss");
    expect(xml).toContain("<channel>");
    expect(xml).toContain("First Note");
    expect(xml).toContain("Second Note");
    expect(xml).toContain("/notes/first-note/");
    expect(xml).toContain("/notes/second-note/");
  });

  it("handles an empty notes list cleanly", () => {
    const xml = generateRssXml([]);
    expect(xml).toContain("<rss");
    expect(xml).toContain("<channel>");
  });
});
