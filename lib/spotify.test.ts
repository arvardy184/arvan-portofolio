import { describe, expect, it } from "vitest";
import { shapeNowPlaying } from "./spotify";

describe("shapeNowPlaying", () => {
  it("shapes an actively playing track", () => {
    const result = shapeNowPlaying({
      is_playing: true,
      item: {
        name: "Naima",
        artists: [{ name: "John Coltrane" }],
        external_urls: { spotify: "https://open.spotify.com/track/abc" },
      },
    });
    expect(result).toEqual({
      isPlaying: true,
      label: "Naima — John Coltrane",
      href: "https://open.spotify.com/track/abc",
    });
  });

  it("falls back to recently played when nothing is currently playing", () => {
    const result = shapeNowPlaying(null, {
      items: [
        {
          track: {
            name: "Daydreaming",
            artists: [{ name: "Radiohead" }],
            external_urls: { spotify: "https://open.spotify.com/track/xyz" },
          },
        },
      ],
    });
    expect(result).toEqual({
      isPlaying: false,
      label: "Daydreaming — Radiohead",
      href: "https://open.spotify.com/track/xyz",
    });
  });

  it("returns null safely on empty or invalid payloads", () => {
    expect(shapeNowPlaying(null, null)).toBeNull();
    expect(shapeNowPlaying({ is_playing: false, item: null })).toBeNull();
  });
});
