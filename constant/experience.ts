export interface Job {
  role: string;
  org: string;
  period: string;
  place?: string;
  points: string[];
}

export const experience: Job[] = [
  {
    role: "Independent Full-Stack Developer",
    org: "Freelance",
    period: "Sep 2024 – Present",
    place: "Fergana",
    points: [
      "Shipped Chinora Academy, a Chrome extension (QRSnip), a Telegram bot and a Telegram Mini App card game (C108), each end to end.",
      "Currently delivering a Flutter attendance system for a client.",
      "Day to day I work with Claude Code and Cursor to move faster.",
    ],
  },
  {
    role: "Mobile Development Trainee",
    org: "Simpl Solutions",
    period: "Apr 2024 – Apr 2025",
    points: [
      "Eight-month Flutter/Dart program; one of five people picked after a developer interview.",
      "Built four practice apps (chat, weather, OTP, gallery) with Clean Architecture and BLoC/Provider.",
      "Integrated REST APIs on Android and iOS.",
    ],
  },
  {
    role: "React Frontend Developer",
    org: "Bugun, Kecha, Ertaga MCHJ",
    period: "May – Aug 2022",
    place: "Bukhara",
    points: [
      "Built React interfaces for a government document-exchange platform in a team of 6–10.",
      "Converted legacy code to mobile-first, responsive layouts.",
      "Rebuilt one or two extra client sites to be fully responsive.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "Dart"] },
  { group: "Frontend", items: ["React", "SvelteKit", "Tailwind CSS", "SSR web design"] },
  { group: "Backend", items: ["Node.js", "FastAPI", "Django", "REST", "PostgreSQL", "MongoDB"] },
  { group: "Mobile & tooling", items: ["Flutter", "BLoC / Provider", "Firebase", "Docker", "Nginx", "Git"] },
  { group: "AI-assisted", items: ["Claude Code", "Cursor", "Code review", "Debugging"] },
];
