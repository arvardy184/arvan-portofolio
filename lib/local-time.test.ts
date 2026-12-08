import { describe, expect, it } from "vitest";
import { formatMalangTime, getMalangSkyPhase } from "./local-time";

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

  it("computes Malang WIB sky phases accurately across the day", () => {
    // 23:00 UTC = 06:00 WIB -> dawn
    expect(getMalangSkyPhase(new Date("2026-12-07T23:00:00Z")).phase).toBe(
      "dawn"
    );
    // 06:00 UTC = 13:00 WIB -> afternoon
    expect(getMalangSkyPhase(new Date("2026-12-07T06:00:00Z")).phase).toBe(
      "afternoon"
    );
    // 10:30 UTC = 17:30 WIB -> golden dusk
    expect(getMalangSkyPhase(new Date("2026-12-07T10:30:00Z")).phase).toBe(
      "golden dusk"
    );
    // 15:00 UTC = 22:00 WIB -> night
    expect(getMalangSkyPhase(new Date("2026-12-07T15:00:00Z")).phase).toBe(
      "night"
    );
  });
});
