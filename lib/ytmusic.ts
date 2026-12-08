export type YtMusicTrackShape = {
  isPlaying: boolean;
  label: string;
  href?: string;
  artwork?: string;
  album?: string;
};

export type YtMusicGistPayload = {
  title?: string;
  artist?: string;
  album?: string | null;
  artwork?: string | null;
  videoId?: string;
  href?: string;
  updatedAt?: string;
} | null;

const ACTIVE_WINDOW_MS = 15 * 60 * 1000;

export function shapeYtMusicPayload(
  payload: YtMusicGistPayload,
  now: Date = new Date()
): YtMusicTrackShape | null {
  const title = payload?.title?.trim();
  if (!title) return null;

  const artist = payload?.artist?.trim();
  const label = artist ? `${title} — ${artist}` : title;
  const href =
    payload?.href?.trim() ||
    (payload?.videoId?.trim()
      ? `https://music.youtube.com/watch?v=${encodeURIComponent(payload.videoId.trim())}`
      : undefined);
  const artwork = payload?.artwork?.trim() || undefined;
  const album = payload?.album?.trim() || undefined;

  let isPlaying = false;
  if (payload?.updatedAt) {
    const updatedMs = Date.parse(payload.updatedAt);
    if (!Number.isNaN(updatedMs)) {
      const ageMs = now.getTime() - updatedMs;
      isPlaying = ageMs >= -60_000 && ageMs <= ACTIVE_WINDOW_MS;
    }
  }

  return {
    isPlaying,
    label,
    href,
    ...(artwork ? { artwork } : {}),
    ...(album ? { album } : {}),
  };
}

export async function fetchYtMusicFromGist(
  gistRawUrl?: string
): Promise<YtMusicTrackShape | null> {
  const url = gistRawUrl?.trim();
  if (!url) return null;

  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const payload = (await res.json()) as YtMusicGistPayload;
    return shapeYtMusicPayload(payload);
  } catch {
    return null;
  }
}
