import { describe, expect, it } from "vitest";
import { shapeYtMusicPayload } from "./ytmusic";

describe("shapeYtMusicPayload", () => {
  it("shapes a recent track and marks isPlaying true within 15 minutes", () => {
    const now = new Date("2026-12-08T11:30:00Z");
    const result = shapeYtMusicPayload(
      {
        title: "Nujabes — Feather",
        artist: "Cise Starr",
        videoId: "hQ5x8pTIWuQ",
        updatedAt: "2026-12-08T11:22:00Z",
      },
      now
    );

    expect(result).toEqual({
      isPlaying: true,
      label: "Nujabes — Feather — Cise Starr",
      href: "https://music.youtube.com/watch?v=hQ5x8pTIWuQ",
    });
  });

  it("marks older history items as recently played (isPlaying false)", () => {
    const now = new Date("2026-12-08T14:00:00Z");
    const result = shapeYtMusicPayload(
      {
        title: "Daydreaming",
        artist: "Radiohead",
        href: "https://music.youtube.com/watch?v=TTAU7lLDZYU",
        updatedAt: "2026-12-08T12:00:00Z",
      },
      now
    );

    expect(result).toEqual({
      isPlaying: false,
      label: "Daydreaming — Radiohead",
      href: "https://music.youtube.com/watch?v=TTAU7lLDZYU",
    });
  });

  it("returns null safely on empty or malformed payloads", () => {
    expect(shapeYtMusicPayload(null)).toBeNull();
    expect(shapeYtMusicPayload({})).toBeNull();
  });
});
