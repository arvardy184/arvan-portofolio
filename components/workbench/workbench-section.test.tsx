import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getPublishedWorkbench } from "@/lib/workbench";
import { WorkbenchSection } from "./workbench-section";

describe("WorkbenchSection", () => {
  it("renders curated works, research, experiments, and background disclosure", () => {
    render(<WorkbenchSection items={getPublishedWorkbench()} />);

    expect(screen.getByText("Okejek")).toBeInTheDocument();
    expect(screen.getByText("Production")).toBeInTheDocument();
    expect(screen.getByText("AccelPose")).toBeInTheDocument();
    expect(screen.getByText("CargoFlow")).toBeInTheDocument();
    expect(
      screen.getByText(/Background, education & direction/i)
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Universitas Brawijaya/i).length
    ).toBeGreaterThanOrEqual(2);
  });
});
