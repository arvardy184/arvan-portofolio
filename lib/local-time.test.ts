import { describe, expect, it } from "vitest";
import { formatMalangTime } from "./local-time";

describe("formatMalangTime", () => {
  it("formats a fixed UTC date in Asia/Jakarta (WIB, UTC+7)", () => {
    // 2026-12-07T06:15:00Z -> 13:15 WIB -> 1:15 PM in Malang
    const fixed = new Date("2026-12-07T06:15:00Z");
    expect(formatMalangTime(fixed)).toBe("1:15 PM in Malang");
  });

  it("handles midnight crossover into morning WIB", () => {
    // 2026-12-07T18:05:00Z -> 01:05 WIB -> 1:05 AM in Malang
    const fixed = new Date("2026-12-07T18:05:00Z");
    expect(formatMalangTime(fixed)).toBe("1:05 AM in Malang");
  });
});
