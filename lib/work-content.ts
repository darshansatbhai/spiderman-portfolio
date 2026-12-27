import type { Project } from "@/lib/validators/schemas";

export type ProjectTone =
  | "scarlet"
  | "violet"
  | "amber"
  | "blue"
  | "sage"
  | "neutral";
export type ProjectLayout = "cinema" | "editorial" | "studio";
export type ProjectFeature = { title: string; body: string };
export type ProjectStack = { label: string; items: string[] };
export type ProjectArtDirection = {
  tone: ProjectTone;
  layout: ProjectLayout;
  shortTitle: string;
  statement: string;
  summary: string;
  features: ProjectFeature[];
  stack: ProjectStack[];
};

type EditorialContent = Omit<ProjectArtDirection, "stack"> & {
  sourceTitle: string;
  sourceDescription: string;
};

const editorial: Record<string, Omit<EditorialContent, "sourceTitle" | "sourceDescription">> = {
  windeck: {
    tone: "scarlet",
    layout: "cinema",
    shortTitle: "WinDeck",
    statement: "Your phone.\nNow a deck.",
    summary:
      "Turn any Android phone into an encrypted, ultra-low-latency touch-screen control panel for Windows over local Wi-Fi.",
    features: [
      {
        title: "Dynamic context switching.",
        body: "Automatically detects the active foreground app on Windows and swaps the mobile tile layout to match.",
      },
      {
        title: "Zero-latency gyro air mouse.",
        body: "Uses native Win32 APIs to turn the phone gyroscope into a high-precision wireless pointer with <5ms latency.",
      },
      {
        title: "AES-256 encrypted local link.",
        body: "End-to-end encrypted Socket.IO communication over local Wi-Fi with built-in anti-brute-force protection.",
      },
    ],
  },
  "lumina-fitness": {
    tone: "violet",
    layout: "editorial",
    shortTitle: "Lumina Fitness",
    statement: "Train smart.\nTrack every rep.",
    summary:
      "A cross-platform Flutter fitness companion with 30-day workout challenges, quick water logging, and streak-based progress tracking.",
    features: [
      {
        title: "Guided workout challenges.",
        body: "Filter routines by muscle focus or difficulty level and jump straight into structured 30-day programs with no equipment required.",
      },
      {
        title: "Progress, calories & streaks.",
        body: "Tracks active streaks, weight logs, daily calories burned, and unfinished sessions so you can resume right where you stopped.",
      },
      {
        title: "Clean Flutter architecture.",
        body: "Built with Flutter, Dart, Riverpod, and Firebase for smooth navigation across Home, Discover, Challenges, Progress, and Profile.",
      },
    ],
  },
  spiddyweb: {
    tone: "blue",
    layout: "editorial",
    shortTitle: "SpiddyWeb",
    statement: "Drop a file.\nShare a PIN.",
    summary:
      "Fast, anonymous temporary file sharing up to 2GB protected by a unique 6-digit PIN and 24-hour auto self-destruct.",
    features: [
      {
        title: "Anonymous & PIN-protected.",
        body: "Zero registration or tracking. Transfers stay protected behind a secret 6-digit PIN.",
      },
      {
        title: "24-hour self-destruct.",
        body: "Privacy-first lifecycle automatically expires and removes uploaded files after 24 hours.",
      },
      {
        title: "Serverless delivery.",
        body: "Powered by Python, Django, and Vercel Serverless Functions for reliable, rapid uploads and downloads.",
      },
    ],
  },
  codedoctor: {
    tone: "sage",
    layout: "studio",
    shortTitle: "CodeDoctor",
    statement: "Spot the bug.\nFix it fast.",
    summary:
      "An AI-powered VS Code sidebar extension that tracks active-file errors, explains them clearly, and applies one-click fixes.",
    features: [
      {
        title: "Active-file error tracking.",
        body: "Automatically collects and surfaces errors from the file you are currently editing in VS Code.",
      },
      {
        title: "One-click AI explain & fix.",
        body: "Turns cryptic stack traces into plain-language explanations and applies suggested patches in place.",
      },
    ],
  },
  lazyreadme: {
    tone: "amber",
    layout: "studio",
    shortTitle: "LazyReadme",
    statement: "Right-click.\nREADME done.",
    summary:
      "Scans any folder directly from the VS Code Explorer using Google Gemini AI to generate a clean README.md instantly.",
    features: [
      {
        title: "Explorer context menu.",
        body: "Right-click any project folder to inspect files and scaffold documentation without leaving the editor.",
      },
      {
        title: "Powered by Gemini AI.",
        body: "Uses @google/genai to analyze folder structure and draft comprehensive setup and usage docs.",
      },
    ],
  },
  "my-3d-portfolio": {
    tone: "neutral",
    layout: "cinema",
    shortTitle: "3D Portfolio",
    statement: "Step inside\nthe room.",
    summary:
      "An interactive 3D room portfolio built with React Three Fiber, clickable objects, lighting toggle, and audio.",
    features: [
      {
        title: "Interactive 3D room.",
        body: "Click the laptop, photo frame, or cupboard inside the scene to uncover projects and skills.",
      },
      {
        title: "Dynamic lighting & audio.",
        body: "Flip the desk lamp to toggle dark mode and tap the speaker for ambient music playback.",
      },
    ],
  },
  "solar-system-explorer": {
    tone: "blue",
    layout: "editorial",
    shortTitle: "Solar Explorer",
    statement: "The universe,\nin WebGL.",
    summary:
      "An interactive 3D solar system simulator with planets, moons, spacecraft, guided tours, and live orbit controls.",
    features: [
      {
        title: "Guided celestial tours.",
        body: "Select planets or spacecraft to inspect facts or cruise through the solar system automatically.",
      },
      {
        title: "Interactive orbital controls.",
        body: "Control orbit speeds, toggle light/dark themes, and capture or share your current viewpoint.",
      },
    ],
  },
  "urban-runner": {
    tone: "scarlet",
    layout: "cinema",
    shortTitle: "Urban Runner",
    statement: "Three lanes.\nZero brakes.",
    summary:
      "A 3D endless runner game built with Three.js, Rapier Physics (WASM), unlockable gear, and Web Audio sound effects.",
    features: [
      {
        title: "Physics-based movement.",
        body: "Jump, slide, and weave across three lanes with an unlockable skateboard shield and escalating speed.",
      },
      {
        title: "Unlockables & persistence.",
        body: "Collect coins to unlock 5 unique characters and skateboards with saved progression.",
      },
      {
        title: "Procedural audio.",
        body: "Synthesizes jump, slide, coin, and collision sounds directly through the Web Audio API.",
      },
    ],
  },
};

const stackGroups = [
  {
    label: "Mobile & Frontend",
    tags: new Set([
      "flutter",
      "dart",
      "provider",
      "riverpod",
      "firebase",
      "ui/ux",
      "mobile app",
      "react",
      "vite",
      "html5",
      "css3",
      "javascript",
      "typescript",
      "tailwind css",
      "three.js",
      "react three fiber",
      "@react-three/drei",
      "webgl",
      "rapier physics",
      "wasm",
      "web audio api",
      "3d website",
    ]),
  },
  {
    label: "Backend, Native & Security",
    tags: new Set([
      "electron.js",
      "node.js",
      "socket.io",
      "powershell ipc",
      "c# native",
      "aes-256",
      "python",
      "django",
      "vercel serverless",
      "vercel",
      "security",
    ]),
  },
  {
    label: "AI & Developer Tools",
    tags: new Set([
      "vs code extension api",
      "llm integration",
      "gemini ai",
      "@google/genai",
      "developer tools",
    ]),
  },
];

function getProjectStack(tags: string[]): ProjectStack[] {
  const groups = stackGroups.map(({ label }) => ({
    label,
    items: [] as string[],
  }));
  const other = { label: "Related topics", items: [] as string[] };
  for (const tag of tags) {
    const index = stackGroups.findIndex((group) =>
      group.tags.has(tag.trim().toLowerCase()),
    );
    (index === -1 ? other : groups[index]).items.push(tag);
  }
  return [...groups, other].filter((group) => group.items.length > 0);
}

export function getProjectArtDirection(project: Project): ProjectArtDirection {
  const content = editorial[project.slug];
  const stack = getProjectStack(project.tags);
  if (content) {
    return {
      tone: content.tone,
      layout: content.layout,
      shortTitle: content.shortTitle,
      statement: content.statement,
      summary: content.summary,
      features: content.features.map((feature) => ({ ...feature })),
      stack,
    };
  }
  return {
    tone: "scarlet",
    layout: "editorial",
    shortTitle: project.title,
    statement: project.title,
    summary: project.description,
    features: [],
    stack,
  };
}

function externalUrl(value?: string): string | undefined {
  const candidate = value?.trim();
  if (!candidate) return undefined;
  try {
    const parsed = new URL(candidate);
    return ["https:", "http:"].includes(parsed.protocol)
      ? candidate
      : undefined;
  } catch {
    return undefined;
  }
}

export function getProjectLinks(project: Project): {
  live?: string;
  github?: string;
} {
  return {
    live: externalUrl(project.liveUrl),
    github: externalUrl(project.githubUrl),
  };
}

export function getProjectNeighbors(
  projects: Project[],
  slug: string,
): { previous?: Project; next?: Project } {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0 || projects.length < 2) return {};
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
