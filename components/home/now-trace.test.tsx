import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NowTrace } from "./now-trace";

describe("NowTrace", () => {
  it("renders nothing when no live or fallback items exist", () => {
    const { container } = render(<NowTrace data={{}} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders only available items and distinguishes playing vs recently played", () => {
    render(
      <NowTrace
        data={{
          listening: {
            label: "Track A — Artist B",
            href: "https://open.spotify.com/track/123",
            isPlaying: false,
          },
          watching: {
            label: "Past Lives (2023)",
            href: "https://letterboxd.com/arvardy/film/past-lives/",
          },
        }}
      />
    );

    expect(screen.getByText("Recently played")).toBeInTheDocument();
    expect(screen.getByText("Track A — Artist B")).toHaveAttribute(
      "href",
      "https://open.spotify.com/track/123"
    );
    expect(screen.getByText("Watching")).toBeInTheDocument();
    expect(screen.getByText("Past Lives (2023)")).toBeInTheDocument();
    expect(screen.queryByText("Reading")).toBeNull();
  });
});
