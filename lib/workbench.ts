import { works, type WorkItem } from "@/data/collection";

export function getPublishedWorkbench(
  source: WorkItem[] = works
): WorkItem[] {
  return source.filter((item) => item.status === "published");
}

export function getWorkbenchBySlug(
  slug: string,
  source: WorkItem[] = works
): WorkItem | undefined {
  return getPublishedWorkbench(source).find((item) => item.id === slug);
}
