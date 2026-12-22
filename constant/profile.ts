export interface Profile {
  name: string;
  alternateName: string[];
  jobTitle: string;
  experienceSince: number;
  location: string;
  education: string;
  siteUrl: string;
  email: string;
  sameAs: {
    github: string;
    linkedin: string;
    telegram: string;
  };
  knowsAbout: string[];
  metaTitle: string;
  headline: string;
  shortDescription: string;
  aboutText: string[];
  lastUpdated: string;
}

/**
 * Single source of truth. Facts come from the CV (Laziz_Tojiboyev_CV.pdf).
 */
export const profile: Profile = {
  name: "Laziz Tojiboyev",
  alternateName: ["Laziz", "Lazizbek Tojiboyev"],
  jobTitle: "Full-Stack AI Engineer",
  experienceSince: 2022,
  location: "Fergana, Uzbekistan",
  education: "Digital Economy, Fergana State Technical University",
  // Canonical URL. TODO: swap to the custom domain once it is live.
  siteUrl: "https://lazizbekdev.github.io/portfolio",
  // CV lists dev.iproger@gmail.com; the old site used laziz.core@gmail.com.
  // TODO: confirm which address should be public.
  email: "dev.iproger@gmail.com",
  sameAs: {
    github: "https://github.com/lazizbekdev",
    linkedin: "https://www.linkedin.com/in/lazizbe/",
    telegram: "https://t.me/corefold",
  },
  knowsAbout: [
    "Full-Stack Development",
    "React",
    "SvelteKit",
    "TypeScript",
    "Node.js",
    "Flutter",
    "Chrome Extensions (Manifest V3)",
    "FastAPI",
    "WebAssembly",
    "Machine Learning (face recognition)",
    "AI-assisted development",
  ],
  metaTitle: "Laziz Tojiboyev – Full-Stack AI Engineer, React & Python",
  headline: "I ship web, mobile and browser products end to end.",
  shortDescription:
    "Full-stack AI engineer in Uzbekistan. Builds web apps, Flutter apps and Chrome extensions with React, Node.js and FastAPI, plus ML like face recognition.",
  aboutText: [
    "I'm a full-stack AI engineer who works across the whole product: interface, server, store listing. Since 2022 I've shipped a live learning platform, a Chrome extension with 1,000+ users and a Telegram bot with 840+ registered users.",
    "I use AI tools (Claude Code, Cursor) for speed and keep review, architecture and debugging in my own hands.",
  ],
  lastUpdated: "2026-12-22",
};

export const stats: { value: string; label: string }[] = [
  { value: "1,000+", label: "QRSnip users" },
  { value: "4.8", label: "Chrome Web Store rating" },
  { value: "840+", label: "Telegram bot users" },
  { value: "14", label: "Languages localized" },
];
