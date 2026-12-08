import { describe, expect, it } from "vitest";
import type { MemoryItem } from "@/data/memories";
import {
  formatMemoryDate,
  getFeaturedMemories,
  getPublishedMemories,
  groupMemoriesByYear,
} from "./memories";

const sample: MemoryItem[] = [
  {
    id: "draft-one",
    kind: "photograph",
    status: "draft",
    src: "/memories/draft.jpg",
    width: 1200,
    height: 900,
    alt: "Draft photo",
    caption: "Draft",
    date: "2026-10-01",
  },
  {
    id: "older-pub",
    kind: "artifact",
    status: "published",
    featured: true,
    src: "/memories/ticket.jpg",
    width: 1200,
    height: 900,
    alt: "Train ticket",
    caption: "Malang morning train",
    date: "2025-08-14",
    place: "Malang",
  },
  {
    id: "newer-pub",
    kind: "photograph",
    status: "published",
    src: "/memories/desk.jpg",
    width: 1200,
    height: 900,
    alt: "Desk photo",
    caption: "Late afternoon light",
    date: "2026-03-20",
    place: "Malang",
    story: "Rain just stopped outside the window.",
  },
];

describe("memories helpers", () => {
  it("filters out drafts and sorts newest first", () => {
    const published = getPublishedMemories(sample);
    expect(published.map((m) => m.id)).toEqual(["newer-pub", "older-pub"]);
  });

  it("prefers explicitly featured items for homepage scrapbook", () => {
    const featured = getFeaturedMemories(sample, 2);
    expect(featured.map((m) => m.id)).toEqual(["older-pub"]);
  });

  it("groups chronologically by year", () => {
    const grouped = groupMemoriesByYear(getPublishedMemories(sample));
    expect(grouped.map((g) => g.year)).toEqual(["2026", "2025"]);
  });

  it("formats ISO dates cleanly", () => {
    expect(formatMemoryDate("2026-03-20")).toBe("Mar 20, 2026");
    expect(formatMemoryDate("2025-08")).toBe("Aug 2025");
  });
});
