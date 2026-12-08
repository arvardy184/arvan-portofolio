import Link from "next/link";
import type { WorkItem } from "@/data/collection";
import { siteProfile } from "@/lib/profile";

export function WorkbenchSection({ items }: { items: WorkItem[] }) {
  if (items.length === 0) return null;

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
        {items.map((item) => (
          <details key={item.id} className="group py-3.5">
            <summary className="cursor-pointer flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-4">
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
              <span className="font-mono text-xs text-faint shrink-0">
                {item.period}
              </span>
            </summary>

            <div className="mt-2.5 pl-4 space-y-2 font-sans text-sm text-sub leading-relaxed max-w-[620px]">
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
          </details>
        ))}

        {/* Expandable background & credentials row — recruiter-friendly without bloating the personal intro */}
        <details className="group py-3.5">
          <summary className="cursor-pointer flex items-baseline justify-between gap-4">
            <span className="font-sans text-sm text-sub group-hover:underline underline-offset-4">
              Background, education &amp; direction
            </span>
            <span
              className="font-mono text-xs text-faint shrink-0"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <div className="mt-2.5 pl-4 font-sans text-sm text-sub space-y-1.5 leading-relaxed max-w-[620px]">
            <p className="m-0">{siteProfile.backgroundSummary}</p>
            <p className="m-0">{siteProfile.educationAndAwards}</p>
          </div>
        </details>
      </div>
    </section>
  );
}
