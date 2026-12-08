export type NowItem = {
  label: string;
  href?: string;
  isPlaying?: boolean;
};

export type NowData = {
  listening?: NowItem | null;
  watching?: NowItem | null;
  reading?: NowItem | null;
};

export function NowTrace({ data }: { data: NowData }) {
  const hasListening = Boolean(data.listening?.label);
  const hasWatching = Boolean(data.watching?.label);
  const hasReading = Boolean(data.reading?.label);

  if (!hasListening && !hasWatching && !hasReading) {
    return null;
  }

  return (
    <div className="mt-3.5 pt-3 border-t border-rule flex flex-wrap items-center gap-2 font-mono text-xs text-sub">
      {hasListening && data.listening && (
        <div className="now-capsule inline-flex items-center gap-2 rounded-full border border-rule bg-paper px-3 py-1 shadow-sm max-w-full">
          <svg
            className={[
              "h-4 w-4 shrink-0 mini-vinyl-spin",
              data.listening.isPlaying ? "" : "opacity-85",
            ].join(" ")}
            style={
              data.listening.isPlaying
                ? undefined
                : { animationDuration: "11s" }
            }
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10.5" fill="var(--ink)" />
            <circle
              cx="12"
              cy="12"
              r="7"
              stroke="var(--bg)"
              strokeOpacity="0.25"
              strokeWidth="0.8"
            />
            <circle cx="12" cy="12" r="3.2" fill="var(--orange)" />
            <circle cx="12" cy="12" r="1" fill="var(--paper)" />
          </svg>
          <span className="text-faint shrink-0">
            {data.listening.isPlaying ? "Listening" : "Recently played"}
          </span>
          {data.listening.href ? (
            <a
              href={data.listening.href}
              target="_blank"
              rel="noreferrer"
              className="prose-link truncate"
            >
              {data.listening.label}
            </a>
          ) : (
            <span className="text-ink truncate">{data.listening.label}</span>
          )}
        </div>
      )}

      {hasWatching && data.watching && (
        <div className="inline-flex items-center gap-2 rounded-full border border-rule bg-paper px-3 py-1 shadow-sm max-w-full">
          <span
            className="inline-block h-2.5 w-3 shrink-0 rounded-[2px] border border-current opacity-70"
            aria-hidden="true"
          />
          <span className="text-faint shrink-0">Watching</span>
          {data.watching.href ? (
            <a
              href={data.watching.href}
              target="_blank"
              rel="noreferrer"
              className="prose-link truncate"
            >
              {data.watching.label}
            </a>
          ) : (
            <span className="text-ink truncate">{data.watching.label}</span>
          )}
        </div>
      )}

      {hasReading && data.reading && (
        <div className="inline-flex items-center gap-2 rounded-full border border-rule bg-paper px-3 py-1 shadow-sm max-w-full">
          <span className="text-faint shrink-0">Reading</span>
          <span className="text-ink truncate">{data.reading.label}</span>
        </div>
      )}
    </div>
  );
}
