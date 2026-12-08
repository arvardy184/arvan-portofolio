import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { MemoryItem } from "@/data/memories";
import { MemoryPrint } from "./memory-print";

const photo: MemoryItem = {
  id: "malang-evening",
  kind: "photograph",
  status: "published",
  src: "/memories/malang-evening.jpg",
  width: 1600,
  height: 1200,
  alt: "Streetlights after rain in Malang",
  caption: "After the rain",
  date: "2026-04-12",
  place: "Malang",
  story: "Walked home slower than usual.",
};

describe("MemoryPrint", () => {
  it("renders full-color photograph without grayscale classes and flips cleanly", () => {
    render(<MemoryPrint item={photo} />);

    const img = screen.getByRole("img", {
      name: "Streetlights after rain in Malang",
    });
    expect(img.className).not.toContain("grayscale");
    expect(screen.getByText("After the rain")).toBeInTheDocument();

    const flipBtn = screen.getByRole("button", {
      name: /Flip After the rain to read the back/i,
    });
    expect(flipBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(flipBtn);
    expect(flipBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Walked home slower than usual.")).toBeInTheDocument();
    expect(screen.getByText("Malang")).toBeInTheDocument();
    expect(screen.getByText("Apr 12, 2026")).toBeInTheDocument();

    const frontBtn = screen.getByRole("button", {
      name: /Flip After the rain back to front/i,
    });
    fireEvent.click(frontBtn);
    expect(flipBtn).toHaveAttribute("aria-pressed", "false");
  });
});
