// Single source of truth for everything the site says. Only verified content
// belongs here. Development fixtures live in ./fixtures.ts and never mix in
// unless NEXT_PUBLIC_FIXTURES=1 — see lib/collection.ts.

export type Kind = "work" | "frame" | "note" | "info";

/** Only "published" entries are rendered or routed. */
export type Status = "published" | "draft";

export type Media = {
  src: string;
  /** Intrinsic pixel size, used to reserve layout space. */
  width: number;
  height: number;
  alt: string;
};

export type ExternalLink = {
  label: string;
  href: string;
};

type Base = {
  /** URL-safe and unique across the whole collection. */
  id: string;
  title: string;
  summary: string;
  status: Status;
  /** Ids of related entries. Only set real relationships. */
  related?: string[];
  /** True for development fixtures. Never set in this file. */
  fixture?: boolean;
};

export type WorkbenchCategory = "work" | "research" | "experiment";

export type WorkbenchStage =
  | "Production"
  | "Shipped"
  | "Research"
  | "Experiment"
  | "Archived";

export type WorkItem = Base & {
  kind: "work";
  category?: WorkbenchCategory;
  stageLabel?: WorkbenchStage;
  /** Short word set large on the plate while no screenshot exists. */
  mark: string;
  role: string;
  employer: string;
  period: string;
  /** Preview copy, 100–180 words in total with the summary. */
  body: string[];
  /** Optional extra detail, shown behind a disclosure. */
  detail?: { title: string; body: string };
  technologies: string[];
  /** Real screenshots only. Empty until supplied. */
  media: Media[];
  links: ExternalLink[];
  sourceNote?: string;
};

export type FrameItem = Base & {
  kind: "frame";
  media: Media;
  /** One short observation. */
  caption?: string;
};

export type NoteItem = Base & {
  kind: "note";
  /** ISO date, only when the real publication date is known. */
  date?: string;
  /** Short notes carry their whole text in `body` and are read in place. */
  form: "field-note" | "essay" | "external";
  body?: string[];
  /** Verified destination for notes published elsewhere. */
  externalUrl?: string;
  publication?: string;
};

export type CollectionItem = WorkItem | FrameItem | NoteItem;

export const site = {
  url: "https://arvardy.netlify.app",
  title: "Arvan Yudhistia — Software Engineer",
  description:
    "A personal index of software projects, visual observations, and notes by Arvan Yudhistia, a software engineer from Indonesia.",
};

export const profile = {
  name: "Arvan Yudhistia",
  role: "Software Engineer",
  location: "Indonesia",
  experience: "3+ years of software engineering experience across production mobile applications and backend integrations.",
  // The word joiner keeps the dash attached to "products" when the line wraps.
  statement: "I build products⁠—and solve the problems behind them.",
  supporting:
    "Software engineer from Indonesia. Working with products, systems, and the details in between.",
  about:
    "My strongest experience is in production mobile applications. I’m interested in the systems beneath the interface: architecture, integrations, debugging, and turning incomplete context into working products.",
  leadership:
    "Hands-on development, technical coordination of a five-person team, code review, and mentoring three interns.",
  exploring: ["Backend engineering", "Applied AI", "Product engineering"],
};

export type Employment = {
  title: string;
  company: string;
  start: string;
  end: string;
};

// Dates are kept exactly as provided, including the overlaps.
export const employment: Employment[] = [
  {
    title: "Software Engineer (Mobile)",
    company: "PT Okejek Kreasi Indonesia",
    start: "August 2024",
    end: "Present",
  },
  {
    title: "Mobile Developer Intern (Part-time)",
    company: "PT Bejana Investidata Globalindo",
    start: "August 2025",
    end: "December 2025",
  },
  {
    title: "Android Developer",
    company: "PT Inovasi Solusindo Sukses",
    start: "October 2023",
    end: "January 2025",
  },
  {
    title: "Flutter Developer",
    company: "PT Putra Kencana",
    start: "July 2023",
    end: "February 2024",
  },
];

// Carried over from the previous site data in this repository. Leave a value
// undefined to remove its link everywhere — nothing renders for a missing
// destination. See MISSING_ASSETS.md for what still needs confirming.
export const contact: {
  email?: string;
  github?: string;
  linkedin?: string;
  resume?: string;
} = {
  email: "arvanardana1@gmail.com",
  github: "https://github.com/arvardy184",
  linkedin: "https://linkedin.com/in/arvanardana",
  resume:
    "https://drive.google.com/file/d/1EP8HDGFKnUYd1pp4EAxOh0ALU4cSMlNe/view?usp=sharing",
};

export const works: WorkItem[] = [
  {
    id: "okejek",
    kind: "work",
    category: "work",
    stageLabel: "Production",
    status: "published",
    title: "Okejek",
    mark: "Okejek",
    role: "Software Engineer (Mobile)",
    employer: "PT Okejek Kreasi Indonesia",
    period: "August 2024 – Present",
    summary:
      "Ride-hailing, food delivery, and marketplace mobile app.",
    body: [
      "Took over the mobile codebase from a partial handover and shipped a working rebuild to production in about three months.",
      "A separate architecture overhaul introduced feature-based modularization and reduced the app size from approximately 50–60 MB to 15 MB.",
      "My work now spans development, architecture, production troubleshooting, backend contributions, code review, and technical coordination across five applications. The engineering team consists of five people, including me.",
    ],
    detail: {
      title: "Fixing a real-time socket stutter",
      body: "A real-time feature kept stuttering in production. It came down to a mismatched pairing ID between the mobile app and the backend. Once both sides used the same ID, live updates ran smoothly.",
    },
    technologies: [
      "Flutter",
      "Dart",
      "REST APIs",
      "WebSocket",
      "Firebase",
      "Google Maps",
      "Hive / local persistence",
    ],
    media: [],
    links: [
      {
        label: "Google Play listing",
        href: "https://play.google.com/store/apps/details?id=id.okejack.okejackapp&hl=en",
      },
    ],
    sourceNote: "Source code is private.",
  },
  {
    id: "iso-document-management",
    kind: "work",
    status: "published",
    title: "ISO Document Management",
    mark: "ISO",
    role: "Android Developer",
    employer: "PT Inovasi Solusindo Sukses",
    period: "October 2023 – January 2025",
    summary:
      "Android app for internal ISO documents and certification workflows.",
    category: "work",
    stageLabel: "Shipped",
    body: ["Built an Android application to digitize ISO certification workflows, including document versioning and task management."],
    technologies: ["Kotlin", "Jetpack Compose", "Room Database", "REST API"],
    media: [],
    links: [],
    sourceNote: "Source code is private.",
  },
  {
    id: "employee-attendance-system",
    kind: "work",
    status: "published",
    title: "Employee Attendance System",
    mark: "Attendance",
    role: "Flutter Developer",
    employer: "PT Putra Kencana",
    period: "July 2023 – February 2024",
    summary:
      "Flutter app for employee attendance, leave, overtime, and expense approvals.",
    category: "work",
    stageLabel: "Shipped",
    body: ["Developed location-based attendance workflows and automated overtime and reimbursement calculations to replace manual administrative steps."],
    technologies: ["Flutter", "Dart", "Geolocation", "Firebase", "Google Maps"],
    media: [],
    links: [],
    sourceNote: "Source code is private.",
  },
  {
    "kind": "work",
    "status": "published",
    "media": [],
    "id": "accelpose",
    "category": "research",
    "stageLabel": "Research",
    "title": "AccelPose",
    "mark": "AccelPose",
    "role": "Undergraduate researcher",
    "employer": "Universitas Brawijaya",
    "period": "Undergraduate thesis",
    "summary": "An Android research tool for benchmarking on-device pose estimation.",
    "body": [
      "Built a real-time pose visualization tool that compares MoveNet and BlazePose across CPU baseline, CPU XNNPACK, and GPU delegates.",
      "The application supports runtime model switching and measures inference latency and frames per second. Its architecture separates model inference, camera processing, and presentation."
    ],
    "technologies": [
      "Kotlin",
      "Jetpack Compose",
      "TensorFlow Lite",
      "MoveNet",
      "BlazePose",
      "CameraX"
    ],
    "links": [
      {
        "label": "Source on GitHub",
        "href": "https://github.com/arvardy184/skripsiarvan"
      }
    ]
  },
  {
    "kind": "work",
    "status": "published",
    "media": [],
    "id": "cargoflow",
    "category": "experiment",
    "stageLabel": "Experiment",
    "title": "CargoFlow",
    "mark": "CargoFlow",
    "role": "Independent developer",
    "employer": "Personal project",
    "period": "Independent demo",
    "summary": "A full-stack logistics operations demo built around shipment lifecycle and business rules.",
    "body": [
      "Built booking, ETA monitoring, overdue detection, and shipment history workflows using synthetic data. The API enforces role-based access and records changes in a transactional audit trail.",
      "One container can have only one active shipment. The database rules account for concurrent requests; the repository also documents architecture decisions, API contracts, and a test strategy."
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "NestJS",
      "Prisma",
      "MySQL",
      "Docker Compose",
      "Jest",
      "Playwright"
    ],
    "links": [
      {
        "label": "Source on GitHub",
        "href": "https://github.com/arvardy184/cargoflow"
      }
    ],
    "sourceNote": "Demonstration project using synthetic data; not a live logistics service."
  },
  {
    "kind": "work",
    "status": "published",
    "media": [],
    "id": "allertify",
    "category": "experiment",
    "stageLabel": "Experiment",
    "title": "Allertify",
    "mark": "Allertify",
    "role": "Backend contributor",
    "employer": "COMPFEST UI SEA team",
    "period": "2025",
    "summary": "A food safety prototype that matches ingredients against a user's allergy profile.",
    "body": [
      "Co-authored the backend, including product-data integration and ingredient matching to flag potential allergens. Supported OCR-based product extraction, personalized risk workflows, and deployment work.",
      "The project was a finalist in the Software Engineering Academy at COMPFEST UI in 2025."
    ],
    "technologies": [
      "Node.js",
      "Express",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "OCR",
      "Open Food Facts API"
    ],
    "links": [
      {
        "label": "Backend on GitHub",
        "href": "https://github.com/Allertify/allertify-be"
      }
    ],
    "sourceNote": "Competition prototype; not a medical product."
  },
  {
    "kind": "work",
    "status": "published",
    "media": [],
    "id": "jagawarung",
    "category": "experiment",
    "stageLabel": "Experiment",
    "title": "JagaWarung",
    "mark": "JagaWarung",
    "role": "Hackathon team contributor",
    "employer": "Hackathon project",
    "period": "Hackathon prototype",
    "summary": "An AI-assisted bookkeeping prototype for small merchants.",
    "body": [
      "Built workflows for extracting receipts, voice-assisted transaction entry, and a dashboard for cash flow and debt. The team delivered the prototype in under 72 hours and reached the national hackathon top 10."
    ],
    "technologies": [
      "Flutter",
      "Node.js",
      "Python",
      "OCR",
      "Speech and LLM integration"
    ],
    "links": [],
    "sourceNote": "Hackathon prototype; no production deployment claimed."
  },
  {
    "kind": "work",
    "status": "published",
    "media": [],
    "id": "stylistiq",
    "category": "experiment",
    "stageLabel": "Experiment",
    "title": "Stylistiq",
    "mark": "Stylistiq",
    "role": "Mobile developer",
    "employer": "Personal project",
    "period": "Prototype",
    "summary": "A React Native experiment in photo-based outfit feedback.",
    "body": [
      "Built a mobile MVP with photo selection, score and recommendation screens, persistent state, and light and dark themes. Outfit analysis currently uses mock data rather than a live AI service."
    ],
    "technologies": [
      "React Native",
      "Expo",
      "TypeScript",
      "NativeWind",
      "Zustand",
      "AsyncStorage"
    ],
    "links": [
      {
        "label": "Source on GitHub",
        "href": "https://github.com/arvardy184/stylistiq"
      }
    ],
    "sourceNote": "Prototype with mock analysis."
  },
];

// No real images have been supplied yet. Add entries here with files under
// public/frames/ and their true pixel dimensions.
export const frames: FrameItem[] = [];

// No writing has been supplied yet. Ideas stay out of this list until there
// is a real body or a verified destination.
export const notes: NoteItem[] = [];
