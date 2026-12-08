import { describe, expect, it } from "vitest";
import { parseLetterboxdRss } from "./letterboxd";

const SAMPLE_RSS = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:letterboxd="https://letterboxd.com">
  <channel>
    <title>Letterboxd - arvardy</title>
    <item>
      <title>Perfect Days, 2023 - ★★★★½</title>
      <link>https://letterboxd.com/arvardy/film/perfect-days/</link>
      <letterboxd:filmTitle>Perfect Days</letterboxd:filmTitle>
      <letterboxd:filmYear>2023</letterboxd:filmYear>
    </item>
  </channel>
</rss>`;

describe("parseLetterboxdRss", () => {
  it("extracts the latest film title, year, and link", () => {
    expect(parseLetterboxdRss(SAMPLE_RSS)).toEqual({
      label: "Perfect Days (2023)",
      href: "https://letterboxd.com/arvardy/film/perfect-days/",
    });
  });

  it("returns null on empty or malformed XML", () => {
    expect(parseLetterboxdRss("")).toBeNull();
    expect(parseLetterboxdRss("<not-rss>garbage</not-rss>")).toBeNull();
  });
});
