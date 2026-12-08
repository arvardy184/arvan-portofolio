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
    "3+ years of software engineering experience across production mobile applications, backend integrations, and operational software. Currently growing toward product engineering, with forward-deployed engineering as a longer-term direction.",
  educationAndAwards:
    "Informatics Engineering, Universitas Brawijaya (2022–2026; GPA 3.91/4.00). 2nd place in Application Development at MAGE X (2024), Software Engineering Academy finalist at COMPFEST UI (2025), and top 10 finalist at the 4C National Game Development Competition (2023).",
  // Proposed personal letter, for Arvan to review before merging.
  letter: {
    firstBefore: "I’m Arvan, a software engineer from Indonesia. I started with mobile apps, and these days most of my work is on ",
    firstAfter: ". I’m also learning how to build beyond the app itself, from backend systems to applied AI.",
    secondBefore: "This site is where I keep the things I make, photographs from ordinary days, and notes on what I’m learning. There’s also room for whatever I’ve been ",
    secondAfter: " lately.",
  },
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
      text: "At Okejek since August 2024. Rebuilt the customer app in about three months and now coordinate a five-person engineering team while staying hands-on.",
      link: { label: "Workbench ↓", href: "#workbench" },
    },
    {
      id: "culture",
      number: 2,
      text: "My film diary is on Letterboxd. I also keep track of music, books, and longer writing elsewhere.",
      link: {
        label: "Letterboxd ↗",
        href: "https://letterboxd.com/arvardy/",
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
    { label: "Letterboxd", href: "https://letterboxd.com/arvardy/", external: true },
    contact.resume
      ? { label: "Résumé", href: contact.resume, external: true }
      : null,
  ].filter(Boolean) as ElsewhereLink[],
  resumeUrl: contact.resume,
  letterboxdRssUrl: "https://letterboxd.com/arvardy/rss/",
};
