"use client";

import Link from "next/link";
import { useState } from "react";
import { contact } from "@/data/collection";
import { siteProfile } from "@/lib/profile";
import { playPaperBrush } from "@/lib/tactile-sound";

export function SiteFooter() {
  const [postcardOpen, setPostcardOpen] = useState(false);

  function handleTogglePostcard() {
    playPaperBrush();
    setPostcardOpen((prev) => !prev);
  }

  return (
    <footer className="mt-12 md:mt-20 pt-5 border-t border-rule max-w-[780px] font-mono text-xs text-sub">
      <div className="flex flex-wrap items-center justify-between gap-3">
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
          <Link href="/text/" className="prose-link">
            /text
          </Link>
        </div>

        {contact.email && (
          <button
            type="button"
            onClick={handleTogglePostcard}
            aria-expanded={postcardOpen}
            aria-controls="aerogramme-postcard"
            className="rounded-full border border-rule bg-paper px-3.5 py-1.5 font-mono text-xs text-ink hover:border-orange transition-colors cursor-pointer shadow-sm"
          >
            ✉ {postcardOpen ? "Fold postcard" : "Aerogramme"}
          </button>
        )}
      </div>

      {contact.email && (
        <div
          id="aerogramme-postcard"
          data-open={postcardOpen ? "true" : "false"}
          className="drawer-grid"
        >
          <div className="drawer-inner">
            <div className="pt-4">
              <div className="aerogramme-border">
                <div className="rounded-[11px] bg-paper p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <div className="md:col-span-8 space-y-2">
                    <div className="font-mono text-xs text-orange uppercase tracking-wider">
                      Par Avion · Air Mail to Malang
                    </div>
                    <p className="m-0 font-serif text-base text-ink leading-relaxed">
                      Say hello, talk about mobile or product engineering, or
                      send over a book or film worth checking out.
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-block pt-1 font-mono text-xs text-orange underline underline-offset-4"
                    >
                      Write to {contact.email} →
                    </a>
                  </div>

                  <div className="md:col-span-4 md:border-l border-dashed border-rule md:pl-5 flex items-center justify-between md:flex-col md:items-end gap-2 font-mono text-xs text-faint">
                    <div className="h-14 w-12 rounded border border-dashed border-rule flex items-center justify-center text-center p-1 text-orange leading-tight">
                      IDN
                      <br />
                      65145
                    </div>
                    <span>Malang, Indonesia</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
