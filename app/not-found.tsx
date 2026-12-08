import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-[920px] px-5 md:px-9 pt-14 pb-24">
      <p className="font-mono text-xs text-faint">404</p>
      <h1 className="mt-3 font-serif text-2xl font-medium text-ink">
        Nothing here at this address.
      </h1>
      <p className="mt-3 max-w-[44ch] text-sm text-sub leading-relaxed">
        This page may have moved or does not exist.
      </p>
      <p className="mt-6">
        <Link href="/" className="prose-link font-mono text-xs">
          ← Back home
        </Link>
      </p>
    </main>
  );
}
