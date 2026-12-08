import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PersonalLetter } from "./personal-letter";

describe("PersonalLetter", () => {
  it("starts with the first note ON and allows closing and switching notes", () => {
    render(<PersonalLetter />);

    const okejekBtn = screen.getByRole("button", { name: /Okejek/i });
    expect(okejekBtn).toHaveAttribute("aria-expanded", "true");

    const closeBtn = screen.getByRole("button", { name: "Close note 1" });
    fireEvent.click(closeBtn);
    expect(okejekBtn).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(okejekBtn);
    expect(okejekBtn).toHaveAttribute("aria-expanded", "true");
  });

  it("renders unboxed margin notes without callout border stripes", () => {
    const { container } = render(<PersonalLetter />);
    const noteEl = container.querySelector("#sidenote-okejek");
    expect(noteEl).not.toBeNull();
    expect(noteEl?.className).not.toContain("border-l");
  });
});
