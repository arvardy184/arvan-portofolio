import { fetchSpotifyNowPlaying } from "../../lib/spotify";
import { fetchYtMusicFromGist } from "../../lib/ytmusic";

export default async function handler(): Promise<Response> {
  const spotifyTrack = await fetchSpotifyNowPlaying({
    SPOTIFY_CLIENT_ID: process.env.SPOTIFY_CLIENT_ID,
    SPOTIFY_CLIENT_SECRET: process.env.SPOTIFY_CLIENT_SECRET,
    SPOTIFY_REFRESH_TOKEN: process.env.SPOTIFY_REFRESH_TOKEN,
  });

  const listening =
    spotifyTrack ??
    (await fetchYtMusicFromGist(process.env.YTMUSIC_GIST_RAW_URL));

  return new Response(JSON.stringify({ listening }), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=30, s-maxage=30",
    },
  });
}
