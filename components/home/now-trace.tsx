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
    <div className="mt-3 pt-2.5 border-t border-rule font-mono text-xs text-sub space-y-1 leading-relaxed">
      {hasListening && data.listening && (
        <div className="flex flex-wrap gap-x-2">
          <span className="text-faint">
            {data.listening.isPlaying ? "Listening" : "Recently played"}
          </span>
          {data.listening.href ? (
            <a
              href={data.listening.href}
              target="_blank"
              rel="noreferrer"
              className="prose-link break-words"
            >
              {data.listening.label}
            </a>
          ) : (
            <span className="break-words">{data.listening.label}</span>
          )}
        </div>
      )}

      {hasWatching && data.watching && (
        <div className="flex flex-wrap gap-x-2">
          <span className="text-faint">Watching</span>
          {data.watching.href ? (
            <a
              href={data.watching.href}
              target="_blank"
              rel="noreferrer"
              className="prose-link break-words"
            >
              {data.watching.label}
            </a>
          ) : (
            <span className="break-words">{data.watching.label}</span>
          )}
        </div>
      )}

      {hasReading && data.reading && (
        <div className="flex flex-wrap gap-x-2">
          <span className="text-faint">Reading</span>
          <span className="break-words">{data.reading.label}</span>
        </div>
      )}
    </div>
  );
}
