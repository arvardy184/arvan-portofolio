import Link from "next/link";
import { siteProfile } from "@/lib/profile";

export function SiteFooter() {
  return (
    <footer className="mt-12 md:mt-20 pt-5 border-t border-rule max-w-[780px] flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-sub">
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {siteProfile.elsewhere.map((link) =>
          link.external ? (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="prose-link"
            >
              {link.label}
            </a>
          ) : (
            <a key={link.label} href={link.href} className="prose-link">
              {link.label}
            </a>
          )
        )}
        <a href="/feed.xml" className="prose-link">
          RSS
        </a>
      </div>

      <Link href="/text/" className="prose-link">
        Plain text (/text)
      </Link>
    </footer>
  );
}
