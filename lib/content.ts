import { notes as rawNotes, til as rawTil } from "#site/content";

export type NoteEntry = {
  slug: string;
  title: string;
  date: string;
  excerpt?: string;
  draft: boolean;
  body: string;
};

export type TilEntry = {
  slug: string;
  title: string;
  date: string;
  draft: boolean;
  body: string;
};

export function filterAndSortNotes(entries: NoteEntry[]): NoteEntry[] {
  return [...entries]
    .filter((entry) => !entry.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function filterAndSortTil(entries: TilEntry[]): TilEntry[] {
  return [...entries]
    .filter((entry) => !entry.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPublishedNotes(): NoteEntry[] {
  return filterAndSortNotes(rawNotes as NoteEntry[]);
}

export function getNoteBySlug(slug: string): NoteEntry | undefined {
  return getPublishedNotes().find((note) => note.slug === slug);
}

export function getPublishedTil(): TilEntry[] {
  return filterAndSortTil(rawTil as TilEntry[]);
}

export function formatEntryDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}
