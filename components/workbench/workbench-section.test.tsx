import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getPublishedWorkbench } from "@/lib/workbench";
import { WorkbenchSection } from "./workbench-section";

describe("WorkbenchSection", () => {
  it("renders all verified works, Okejek Production status, and background disclosure", () => {
    render(<WorkbenchSection items={getPublishedWorkbench()} />);

    expect(screen.getByText("Okejek")).toBeInTheDocument();
    expect(screen.getByText("Production")).toBeInTheDocument();
    expect(screen.getByText("ISO Document Management")).toBeInTheDocument();
    expect(screen.getByText("Employee Attendance System")).toBeInTheDocument();
    expect(
      screen.getByText(/Background, education & direction/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Universitas Brawijaya/i)).toBeInTheDocument();
  });
});
