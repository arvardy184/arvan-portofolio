"""Sync the latest YouTube Music history item to a GitHub Gist as JSON.

Required environment variables:
  YTMUSIC_AUTH_JSON  - Contents of `browser.json` generated via `ytmusicapi browser`
  YTMUSIC_GIST_ID    - Target GitHub Gist ID
  GIST_TOKEN         - GitHub personal access token with `gist` scope
"""

from __future__ import annotations

import json
import os
import sys
import tempfile
import urllib.request
from datetime import datetime, timezone

from ytmusicapi import YTMusic


def main() -> int:
    auth_json = os.environ.get("YTMUSIC_AUTH_JSON", "").strip()
    gist_id = os.environ.get("YTMUSIC_GIST_ID", "").strip()
    gist_token = os.environ.get("GIST_TOKEN", "").strip()

    if not auth_json or not gist_id or not gist_token:
        print(
            "Skipping sync: set YTMUSIC_AUTH_JSON, YTMUSIC_GIST_ID, and GIST_TOKEN.",
            file=sys.stderr,
        )
        return 0

    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as tmp:
        tmp.write(auth_json)
        auth_path = tmp.name

    try:
        yt = YTMusic(auth_path)
        history = yt.get_history()
    finally:
        if os.path.exists(auth_path):
            os.remove(auth_path)

    if not history:
        print("No YouTube Music history items returned.")
        return 0

    latest = history[0]
    title = (latest.get("title") or "").strip()
    artists = ", ".join(
        a.get("name", "").strip()
        for a in (latest.get("artists") or [])
        if a.get("name")
    )
    video_id = (latest.get("videoId") or "").strip()
    href = f"https://music.youtube.com/watch?v={video_id}" if video_id else None
    album = ((latest.get("album") or {}).get("name") or "").strip() or None
    thumbnails = latest.get("thumbnails") or []
    artwork = (thumbnails[-1].get("url") or "").strip() if thumbnails else None

    if not title:
        print("Latest history item has no title; skipping update.")
        return 0

    payload = {
        "title": title,
        "artist": artists,
        "album": album,
        "artwork": artwork,
        "videoId": video_id,
        "href": href,
        "updatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
    }

    body = json.dumps(
        {
            "files": {
                "ytmusic-now.json": {
                    "content": json.dumps(payload, indent=2) + "\n",
                }
            }
        }
    ).encode("utf-8")

    req = urllib.request.Request(
        f"https://api.github.com/gists/{gist_id}",
        data=body,
        method="PATCH",
        headers={
            "Authorization": f"Bearer {gist_token}",
            "Accept": "application/vnd.github+json",
            "Content-Type": "application/json",
            "User-Agent": "arvan-ytmusic-sync",
        },
    )

    with urllib.request.urlopen(req, timeout=15) as resp:
        print(f"Updated gist {gist_id} ({resp.status}): {title} — {artists}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
