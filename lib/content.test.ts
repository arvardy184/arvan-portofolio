import { describe, expect, it } from "vitest";
import {
  filterAndSortNotes,
  filterAndSortTil,
  formatEntryDate,
  type NoteEntry,
  type TilEntry,
} from "./content";

describe("content helpers", () => {
  it("handles empty note and TIL lists safely", () => {
    expect(filterAndSortNotes([])).toEqual([]);
    expect(filterAndSortTil([])).toEqual([]);
  });

  it("filters out drafts and sorts newest first", () => {
    const notes: NoteEntry[] = [
      {
        slug: "older",
        title: "Older note",
        date: "2025-05-01T00:00:00.000Z",
        draft: false,
        body: "<p>Old</p>",
      },
      {
        slug: "draft-note",
        title: "Unfinished draft",
        date: "2026-11-01T00:00:00.000Z",
        draft: true,
        body: "<p>Draft</p>",
      },
      {
        slug: "newer",
        title: "Newer note",
        date: "2026-08-15T00:00:00.000Z",
        draft: false,
        body: "<p>New</p>",
      },
    ];
    const til: TilEntry[] = [
      {
        slug: "t1",
        title: "TIL one",
        date: "2026-01-10T00:00:00.000Z",
        draft: false,
        body: "<p>Learned</p>",
      },
    ];

    expect(filterAndSortNotes(notes).map((n) => n.slug)).toEqual([
      "newer",
      "older",
    ]);
    expect(filterAndSortTil(til)).toHaveLength(1);
    expect(formatEntryDate("2026-08-15T00:00:00.000Z")).toBe("Aug 15, 2026");
  });
});
