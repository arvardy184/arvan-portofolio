"use client";

import Link from "next/link";
import { useState } from "react";
import type { WorkItem } from "@/data/collection";
import { siteProfile } from "@/lib/profile";
import { playMechanicalClick } from "@/lib/tactile-sound";

export function WorkbenchSection({ items }: { items: WorkItem[] }) {
  // Lead item starts open so visitors immediately see one real engineering story;
  // clicking any row glides smoothly via CSS spring grid-template-rows.
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    items[0] ? { [items[0].id]: true } : {}
  );

  if (items.length === 0) return null;

  function toggleRow(id: string) {
    playMechanicalClick(840);
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const bgOpen = Boolean(openIds["__background"]);

  return (
    <section
      id="workbench"
      aria-label="Workbench"
      className="mt-10 md:mt-16 max-w-[780px]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-ink font-medium">
          Workbench
        </h2>
        <span className="font-mono text-xs text-faint">
          Work, research &amp; experiments
        </span>
      </div>

      <div className="divide-y divide-rule border-t border-b border-rule">
        {items.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          const panelId = `wb-panel-${item.id}`;

          return (
            <div key={item.id} className="py-3.5">
              <button
                type="button"
                onClick={() => toggleRow(item.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group w-full text-left bg-transparent border-0 p-0 cursor-pointer flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-4"
              >
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="font-sans text-[15px] font-medium text-ink group-hover:underline underline-offset-4">
                    {item.title}
                  </span>
                  {item.stageLabel && (
                    <span
                      className={
                        item.stageLabel === "Production"
                          ? "font-mono text-xs text-orange"
                          : "font-mono text-xs text-faint"
                      }
                    >
                      {item.stageLabel}
                    </span>
                  )}
                  <span className="font-sans text-xs text-sub">{item.role}</span>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs text-faint shrink-0">
                  <span>{item.period}</span>
                  <span
                    aria-hidden="true"
                    className={[
                      "inline-block text-sm leading-none transition-transform duration-200",
                      isOpen ? "rotate-45 text-orange" : "rotate-0 text-faint",
                    ].join(" ")}
                  >
                    +
                  </span>
                </div>
              </button>

              <div
                id={panelId}
                data-open={isOpen ? "true" : "false"}
                className="drawer-grid"
              >
                <div className="drawer-inner">
                  <div className="pt-2.5 pl-4 space-y-2 font-sans text-sm text-sub leading-relaxed max-w-[620px]">
                    <p className="m-0">{item.summary}</p>

                    {item.body[0] && <p className="m-0">{item.body[0]}</p>}

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-faint pt-0.5">
                      {item.employer && <span>{item.employer}</span>}
                      {item.technologies.length > 0 && (
                        <span>{item.technologies.join(", ")}</span>
                      )}
                      <Link
                        href={`/work/${item.id}/`}
                        className="prose-link text-ink"
                      >
                        Details →
                      </Link>
                      {item.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="prose-link text-ink"
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Expandable background & credentials drawer */}
        <div className="py-3.5">
          <button
            type="button"
            onClick={() => toggleRow("__background")}
            aria-expanded={bgOpen}
            aria-controls="wb-panel-background"
            className="group w-full text-left bg-transparent border-0 p-0 cursor-pointer flex items-baseline justify-between gap-4"
          >
            <span className="font-sans text-sm text-sub group-hover:underline underline-offset-4">
              Background, education &amp; direction
            </span>
            <span
              aria-hidden="true"
              className={[
                "inline-block font-mono text-sm leading-none transition-transform duration-200 shrink-0",
                bgOpen ? "rotate-45 text-orange" : "rotate-0 text-faint",
              ].join(" ")}
            >
              +
            </span>
          </button>

          <div
            id="wb-panel-background"
            data-open={bgOpen ? "true" : "false"}
            className="drawer-grid"
          >
            <div className="drawer-inner">
              <div className="pt-2.5 pl-4 font-sans text-sm text-sub space-y-1.5 leading-relaxed max-w-[620px]">
                <p className="m-0">{siteProfile.backgroundSummary}</p>
                <p className="m-0">{siteProfile.educationAndAwards}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
