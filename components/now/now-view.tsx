"use client";

import type { NowData } from "@/components/home/now-trace";
import { useNow } from "@/components/home/use-now";
import { siteProfile } from "@/lib/profile";

export function NowView({ initial }: { initial: NowData }) {
  const live = useNow(initial);

  return (
    <div className="space-y-8">
      <section className="space-y-3 border-t border-rule pt-6">
        <h2 className="font-mono text-xs uppercase tracking-wider text-faint">
          Listening &amp; watching
        </h2>

        <dl className="m-0 space-y-2.5 text-sm">
          <div className="flex flex-wrap gap-x-3 gap-y-0.5">
            <dt className="font-mono text-xs text-faint min-w-[7rem]">
              {live.listening?.isPlaying ? "Listening now" : "Recently played"}
            </dt>
            <dd className="m-0 text-ink">
              {live.listening?.label ? (
                <div className="flex items-center gap-3">
                  {live.listening.artwork && (
                    <img
                      src={live.listening.artwork}
                      alt={live.listening.album ?? live.listening.label}
                      width={48}
                      height={48}
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-lg border border-rule object-cover shadow-sm"
                    />
                  )}
                  <div className="space-y-0.5">
                    <div>
                      {live.listening.href ? (
                        <a
                          href={live.listening.href}
                          target="_blank"
                          rel="noreferrer"
                          className="prose-link"
                        >
                          {live.listening.label} ↗
                        </a>
                      ) : (
                        live.listening.label
                      )}
                    </div>
                    {live.listening.album && (
                      <div className="font-mono text-xs text-faint">
                        {live.listening.album}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <span className="text-faint">Not connected right now.</span>
              )}
            </dd>
          </div>

          <div className="flex flex-wrap gap-x-3 gap-y-0.5">
            <dt className="font-mono text-xs text-faint min-w-[7rem]">
              Watched lately
            </dt>
            <dd className="m-0 text-ink">
              {live.watching?.label ? (
                live.watching.href ? (
                  <a
                    href={live.watching.href}
                    target="_blank"
                    rel="noreferrer"
                    className="prose-link"
                  >
                    {live.watching.label} ↗
                  </a>
                ) : (
                  live.watching.label
                )
              ) : (
                <span className="text-faint">
                  No recent Letterboxd entry fetched.
                </span>
              )}
            </dd>
          </div>
        </dl>
      </section>

      <section className="space-y-2.5 border-t border-rule pt-6">
        <h2 className="font-mono text-xs uppercase tracking-wider text-faint">
          Exploring lately
        </h2>
        <p className="m-0 text-sm text-sub leading-relaxed">
          {siteProfile.exploring.join(", ")}.
        </p>
      </section>
    </div>
  );
}
