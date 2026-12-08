import { describe, expect, it } from "vitest";
import type { WorkItem } from "@/data/collection";
import { getPublishedWorkbench, getWorkbenchBySlug } from "./workbench";

describe("workbench helpers", () => {
  it("returns the curated published works with honest stages", () => {
    const items = getPublishedWorkbench();
    expect(items.map((w) => w.id)).toEqual([
      "okejek",
      "iso-document-management",
      "employee-attendance-system",
      "accelpose",
      "cargoflow",
      "allertify",
      "jagawarung",
      "stylistiq",
    ]);
    expect(items[0]?.stageLabel).toBe("Production");
    expect(items.find((w) => w.id === "accelpose")?.stageLabel).toBe("Research");
    expect(items.find((w) => w.id === "cargoflow")?.stageLabel).toBe("Experiment");
  });

  it("excludes draft research/experiments until published", () => {
    const mock: WorkItem[] = [
      {
        id: "draft-exp",
        kind: "work",
        category: "experiment",
        stageLabel: "Experiment",
        status: "draft",
        title: "Unconfirmed Experiment",
        summary: "Draft only",
        mark: "Exp",
        role: "Author",
        employer: "Personal",
        period: "2026",
        body: [],
        technologies: [],
        media: [],
        links: [],
      },
    ];
    expect(getPublishedWorkbench(mock)).toEqual([]);
    expect(getWorkbenchBySlug("okejek")?.title).toBe("Okejek");
  });
});
