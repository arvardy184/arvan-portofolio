export type MemoryKind = "photograph" | "artifact";

export type MemoryStatus = "published" | "draft";

export type MemoryItem = {
  /** URL-safe unique identifier */
  id: string;
  kind: MemoryKind;
  status: MemoryStatus;
  /** Set true on up to 3 items to feature in the homepage scrapbook */
  featured?: boolean;
  /** Public path under /memories/... (original full-color image, never grayscale) */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Short genuine handwritten caption shown below the print */
  caption: string;
  /** ISO date (YYYY-MM-DD or YYYY-MM) for chronological sorting */
  date: string;
  /** Optional location (e.g. "Malang") */
  place?: string;
  /** Optional personal story revealed on the back of the print */
  story?: string;
};

/**
 * Real photographs and personal artifacts belong here.
 * Keep empty until real files are placed in `public/memories/` —
 * empty collections stay hidden on the homepage in production.
 */
export const memories: MemoryItem[] = [];
