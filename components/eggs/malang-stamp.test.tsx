import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MalangStamp } from "./malang-stamp";

describe("MalangStamp", () => {
  it("is visible by default and toggles when typing 'malang' outside inputs", () => {
    render(<MalangStamp />);
    expect(
      screen.getAllByLabelText("Malang postmark stamp").length
    ).toBeGreaterThan(0);

    for (const ch of "malang") {
      fireEvent.keyDown(window, { key: ch });
    }
    expect(screen.queryByLabelText("Malang postmark stamp")).toBeNull();

    for (const ch of "malang") {
      fireEvent.keyDown(window, { key: ch });
    }
    expect(
      screen.getAllByLabelText("Malang postmark stamp").length
    ).toBeGreaterThan(0);
  });

  it("ignores keystrokes typed inside form inputs", () => {
    render(
      <div>
        <input aria-label="search" />
        <MalangStamp />
      </div>
    );
    const input = screen.getByLabelText("search");
    for (const ch of "malang") {
      fireEvent.keyDown(input, { key: ch });
    }
    expect(
      screen.getAllByLabelText("Malang postmark stamp").length
    ).toBeGreaterThan(0);
  });
});
