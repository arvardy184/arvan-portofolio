import { describe, expect, it } from "vitest";
import { shapeYtMusicPayload } from "./ytmusic";

describe("shapeYtMusicPayload", () => {
  it("shapes a recent track with artwork & album and marks isPlaying true within 15 minutes", () => {
    const now = new Date("2026-12-08T11:30:00Z");
    const result = shapeYtMusicPayload(
      {
        title: "Welcome to the Black Parade",
        artist: "My Chemical Romance",
        album: "The Black Parade",
        artwork: "https://lh3.googleusercontent.com/example=w226-h226",
        videoId: "RRKJiM9Njr8",
        updatedAt: "2026-12-08T11:22:00Z",
      },
      now
    );

    expect(result).toEqual({
      isPlaying: true,
      label: "Welcome to the Black Parade — My Chemical Romance",
      album: "The Black Parade",
      artwork: "https://lh3.googleusercontent.com/example=w226-h226",
      href: "https://music.youtube.com/watch?v=RRKJiM9Njr8",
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
