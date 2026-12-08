export type SpotifyTrackShape = {
  isPlaying: boolean;
  label: string;
  href?: string;
  artwork?: string;
  album?: string;
};

type SpotifyArtist = { name?: string };
type SpotifyTrack = {
  name?: string;
  artists?: SpotifyArtist[];
  album?: { name?: string; images?: Array<{ url?: string }> };
  external_urls?: { spotify?: string };
};

type CurrentlyPlayingPayload = {
  is_playing?: boolean;
  item?: SpotifyTrack | null;
} | null;

type RecentlyPlayedPayload = {
  items?: Array<{ track?: SpotifyTrack | null }>;
} | null;

function formatTrack(
  track: SpotifyTrack | null | undefined,
  isPlaying: boolean
): SpotifyTrackShape | null {
  if (!track?.name) return null;
  const artists = (track.artists ?? [])
    .map((a) => a.name?.trim())
    .filter(Boolean)
    .join(", ");
  const label = artists ? `${track.name} — ${artists}` : track.name;
  const artwork = track.album?.images?.[0]?.url;
  const album = track.album?.name;
  return {
    isPlaying,
    label,
    href: track.external_urls?.spotify,
    ...(artwork ? { artwork } : {}),
    ...(album ? { album } : {}),
  };
}

export function shapeNowPlaying(
  currentlyPlaying: CurrentlyPlayingPayload,
  recentlyPlayed?: RecentlyPlayedPayload
): SpotifyTrackShape | null {
  if (currentlyPlaying?.item?.name) {
    return formatTrack(
      currentlyPlaying.item,
      Boolean(currentlyPlaying.is_playing)
    );
  }
  const latestRecent = recentlyPlayed?.items?.[0]?.track;
  if (latestRecent?.name) {
    return formatTrack(latestRecent, false);
  }
  return null;
}

export type SpotifyEnv = {
  SPOTIFY_CLIENT_ID?: string;
  SPOTIFY_CLIENT_SECRET?: string;
  SPOTIFY_REFRESH_TOKEN?: string;
};

export async function fetchSpotifyNowPlaying(
  env: SpotifyEnv
): Promise<SpotifyTrackShape | null> {
  const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } =
    env;
  if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) {
    return null;
  }

  try {
    const basic = Buffer.from(
      `${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`
    ).toString("base64");

    const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: SPOTIFY_REFRESH_TOKEN,
      }),
      signal: AbortSignal.timeout(4000),
    });

    if (!tokenRes.ok) return null;
    const tokenJson = (await tokenRes.json()) as { access_token?: string };
    const accessToken = tokenJson.access_token;
    if (!accessToken) return null;

    const currentRes = await fetch(
      "https://api.spotify.com/v1/me/player/currently-playing",
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        signal: AbortSignal.timeout(4000),
      }
    );

    if (currentRes.status === 200) {
      const currentJson = (await currentRes.json()) as CurrentlyPlayingPayload;
      const shaped = shapeNowPlaying(currentJson);
      if (shaped) return shaped;
    }

    const recentRes = await fetch(
      "https://api.spotify.com/v1/me/player/recently-played?limit=1",
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        signal: AbortSignal.timeout(4000),
      }
    );

    if (recentRes.ok) {
      const recentJson = (await recentRes.json()) as RecentlyPlayedPayload;
      return shapeNowPlaying(null, recentJson);
    }

    return null;
  } catch {
    return null;
  }
}
