import type { NowData } from "@/components/home/now-trace";
import { fetchLetterboxdLatest } from "./letterboxd";
import { siteProfile } from "./profile";
import { fetchSpotifyNowPlaying } from "./spotify";
import { fetchYtMusicFromGist } from "./ytmusic";

export async function getBuildTimeNow(): Promise<NowData> {
  const [spotifyRes, ytMusicRes, letterboxdRes] = await Promise.allSettled([
    fetchSpotifyNowPlaying({
      SPOTIFY_CLIENT_ID: process.env.SPOTIFY_CLIENT_ID,
      SPOTIFY_CLIENT_SECRET: process.env.SPOTIFY_CLIENT_SECRET,
      SPOTIFY_REFRESH_TOKEN: process.env.SPOTIFY_REFRESH_TOKEN,
    }),
    fetchYtMusicFromGist(process.env.YTMUSIC_GIST_RAW_URL),
    fetchLetterboxdLatest(siteProfile.letterboxdRssUrl),
  ]);

  const spotifyTrack =
    spotifyRes.status === "fulfilled" ? spotifyRes.value : null;
  const ytMusicTrack =
    ytMusicRes.status === "fulfilled" ? ytMusicRes.value : null;
  const watching =
    letterboxdRes.status === "fulfilled" ? letterboxdRes.value : null;

  return {
    listening: spotifyTrack ?? ytMusicTrack,
    watching,
  };
}
