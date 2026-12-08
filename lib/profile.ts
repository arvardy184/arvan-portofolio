import { contact, profile as baseProfile } from "@/data/collection";

export type Sidenote = {
  id: string;
  number: number;
  text: string;
  link?: { label: string; href: string; external?: boolean };
};

export type ElsewhereLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const siteProfile = {
  name: baseProfile.name,
  location: baseProfile.location,
  city: "Malang",
  timeZone: "Asia/Jakarta",
  coordinates: "07°58'S 112°37'E",
  role: baseProfile.role,
  experience: baseProfile.experience,
  exploring: baseProfile.exploring,
  backgroundSummary:
    "3+ years building production mobile apps. Interested in how interfaces connect to backend systems, and moving toward product and forward-deployed engineering.",
  educationAndAwards:
    "Informatics Engineering at Universitas Brawijaya (3.91 GPA while working). 2nd place in Application Development at MAGE X.",
  // Optional handwritten margin annotations authored by Arvan.
  // Kept empty until Arvan supplies genuine personal notes; pressing 'p' toggles them only when present.
  authorAnnotations: {
    letter: undefined as string | undefined,
    commonplace: undefined as string | undefined,
  },
  sidenotes: [
    {
      id: "okejek",
      number: 1,
      text: "Mobile engineer at Okejek since Aug 2024. Mostly Flutter, backend integrations, and mentoring interns.",
      link: { label: "Workbench ↓", href: "#workbench" },
    },
    {
      id: "culture",
      number: 2,
      text: "Music on Spotify, films on Letterboxd, books on StoryGraph, and longer notes on Substack.",
      link: {
        label: "Substack ↗",
        href: "https://substack.com/@arvardy",
        external: true,
      },
    },
  ] satisfies Sidenote[],
  writingElsewhere: [
    {
      label: "Substack (@arvardy)",
      href: "https://substack.com/@arvardy",
      external: true,
    },
    {
      label: "Medium",
      href: "https://medium.com/@arvanardana1",
      external: true,
    },
  ] satisfies ElsewhereLink[],
  elsewhere: [
    contact.email ? { label: "Email", href: `mailto:${contact.email}` } : null,
    contact.github
      ? { label: "GitHub", href: contact.github, external: true }
      : null,
    contact.linkedin
      ? { label: "LinkedIn", href: contact.linkedin, external: true }
      : null,
    {
      label: "Substack",
      href: "https://substack.com/@arvardy",
      external: true,
    },
    contact.resume
      ? { label: "Résumé", href: contact.resume, external: true }
      : null,
  ].filter(Boolean) as ElsewhereLink[],
  resumeUrl: contact.resume,
  letterboxdRssUrl: "https://letterboxd.com/arvardy/rss/",
};
