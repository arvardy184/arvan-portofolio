import { describe, expect, it, vi } from "vitest";
import {
  computeLampMaxRadius,
  triggerLampThemeSwitch,
} from "./lamp-transition";

describe("lamp-transition", () => {
  it("computes full viewport diagonal radius from the top-right lamp corner", () => {
    const r = computeLampMaxRadius(960, 50, 1000, 800);
    // Furthest corner is bottom-left (0, 800): hypot(960, 750) ≈ 1218.2 -> ceil 1219
    expect(r).toBe(1219);
  });

  it("falls back cleanly to setTheme and fires tungsten bloom event when startViewTransition is unavailable", () => {
    const setTheme = vi.fn();
    const bloomSpy = vi.fn();
    window.addEventListener("arvan:lamp-bloom", bloomSpy);

    triggerLampThemeSwitch({
      isCurrentlyDark: false,
      setTheme,
      originEl: null,
    });

    expect(setTheme).toHaveBeenCalledWith("dark");
    expect(bloomSpy).toHaveBeenCalledTimes(1);
    window.removeEventListener("arvan:lamp-bloom", bloomSpy);
  });
});
