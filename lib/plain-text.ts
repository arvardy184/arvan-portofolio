import type { NowData } from "@/components/home/now-trace";
import { site, works, type WorkItem } from "@/data/collection";
import type { MemoryItem } from "@/data/memories";
import type { NoteEntry, TilEntry } from "@/lib/content";
import { siteProfile } from "@/lib/profile";

type PlainTextInput = {
  now: NowData;
  memories: MemoryItem[];
  workbench: WorkItem[];
  notes: NoteEntry[];
  tils: TilEntry[];
};

export function renderPlainTextSite({
  now,
  memories,
  workbench,
  notes,
  tils,
}: PlainTextInput): string {
  const lines: string[] = [];

  lines.push(siteProfile.name.toUpperCase());
  lines.push(`${siteProfile.location} — ${site.url}`);
  lines.push("");

  if (now.listening?.label || now.watching?.label) {
    lines.push("RIGHT NOW");
    if (now.listening?.label) {
      lines.push(
        `  ${now.listening.isPlaying ? "Listening" : "Recently played"} : ${now.listening.label}`
      );
    }
    if (now.watching?.label) {
      lines.push(`  Watching        : ${now.watching.label}`);
    }
    lines.push("");
  }

  lines.push("ABOUT");
  lines.push(
    "  I'm Arvan, based in Indonesia. I build software, mostly mobile apps"
  );
  lines.push(
    "  like Okejek, along with backend work and applied AI. Outside of work,"
  );
  lines.push(
    "  this is where I keep photographs from ordinary days, notes on what"
  );
  lines.push(
    "  I'm learning, and whatever I'm listening to or watching lately."
  );
  lines.push("");

  if (memories.length > 0) {
    lines.push("MEMORIES");
    for (const m of memories) {
      const meta = [m.date, m.place].filter(Boolean).join(" · ");
      lines.push(`  * ${m.caption}${meta ? ` (${meta})` : ""}`);
      if (m.story) lines.push(`    ${m.story}`);
    }
    lines.push("");
  }

  lines.push("WORKBENCH");
  for (const w of workbench) {
    const stage = w.stageLabel ? ` [${w.stageLabel}]` : "";
    lines.push(`  * ${w.title}${stage} (${w.period}) — ${w.role}`);
    lines.push(`    ${w.employer}`);
    lines.push(`    ${w.summary}`);
    if (w.links[0]) {
      lines.push(`    ${w.links[0].label}: ${w.links[0].href}`);
    }
    lines.push("");
  }
  lines.push(`  Background: ${siteProfile.backgroundSummary}`);
  lines.push(`  Education : ${siteProfile.educationAndAwards}`);
  lines.push("");

  lines.push("COMMONPLACE");
  const okejekNote = works.find((w) => w.id === "okejek")?.detail;
  if (okejekNote) {
    lines.push(`  * Field note — ${okejekNote.title}:`);
    lines.push(`    ${okejekNote.body}`);
  }
  for (const note of notes) {
    lines.push(`  * Note — ${note.title} (${note.date.slice(0, 10)})`);
    lines.push(`    ${site.url}/notes/${note.slug}/`);
  }
  for (const til of tils) {
    lines.push(`  * TIL — ${til.title} (${til.date.slice(0, 10)})`);
  }
  lines.push(`  Exploring : ${siteProfile.exploring.join(", ")}`);
  lines.push("");

  lines.push("ELSEWHERE");
  for (const link of siteProfile.elsewhere) {
    lines.push(`  ${link.label.padEnd(9)} : ${link.href}`);
  }

  return lines.join("\n");
}
