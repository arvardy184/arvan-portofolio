import { memories as realMemories, type MemoryItem } from "@/data/memories";

export function sortMemoriesNewestFirst(items: MemoryItem[]): MemoryItem[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPublishedMemories(
  source: MemoryItem[] = realMemories
): MemoryItem[] {
  return sortMemoriesNewestFirst(
    source.filter((item) => item.status === "published")
  );
}

export function getFeaturedMemories(
  source: MemoryItem[] = realMemories,
  limit = 3
): MemoryItem[] {
  const published = getPublishedMemories(source);
  const featured = published.filter((item) => item.featured);
  if (featured.length > 0) {
    return featured.slice(0, limit);
  }
  return published.slice(0, limit);
}

export function groupMemoriesByYear(
  items: MemoryItem[]
): Array<{ year: string; items: MemoryItem[] }> {
  const map = new Map<string, MemoryItem[]>();
  for (const item of sortMemoriesNewestFirst(items)) {
    const year = item.date.slice(0, 4) || "Undated";
    const group = map.get(year) ?? [];
    group.push(item);
    map.set(year, group);
  }
  return Array.from(map.entries()).map(([year, groupItems]) => ({
    year,
    items: groupItems,
  }));
}

export function formatMemoryDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length < 2) return isoDate;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = parts[2] ? Number(parts[2]) : undefined;
  const d = new Date(Date.UTC(year, month, day ?? 1));
  if (Number.isNaN(d.getTime())) return isoDate;

  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    ...(day ? { day: "numeric" } : {}),
  }).format(d);
}
