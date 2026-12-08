"use client";

import { useEffect, useState } from "react";
import type { NowData, NowItem } from "./now-trace";

export function useNow(initial: NowData): NowData {
  const [data, setData] = useState<NowData>(initial);

  useEffect(() => {
    let active = true;

    async function fetchLive() {
      try {
        const res = await fetch("/.netlify/functions/now-playing", {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) return;
        const payload = (await res.json()) as {
          listening?: NowItem | null;
        };
        if (active && payload.listening?.label) {
          setData((prev) => ({
            ...prev,
            listening: payload.listening,
          }));
        }
      } catch {
        // Degrade quietly to build-time initial data
      }
    }

    fetchLive();
    return () => {
      active = false;
    };
  }, []);

  return data;
}
