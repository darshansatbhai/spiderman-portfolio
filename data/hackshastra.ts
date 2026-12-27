import type { HackShastraEvent } from "@/components/hackshastra/event-archive";

export const hackshastra = {
  website: "https://www.daarshannexaa.in/",
  about: "https://www.daarshannexaa.in/about",
  contact: "https://www.daarshannexaa.in/contact",
  email: "darshansatbhai38@gmail.com",
  instagram: "https://www.instagram.com/itsokay.darshan/",
  linkedin: "https://www.linkedin.com/in/darshan-satbhai-212600423",
  community: "https://github.com/darshansatbhai",
  chapters: "https://www.daarshannexaa.in/contact",
  logo: "/icon.svg",
  arena: "",
  celebration: "",
  moments: [
    {
      src: "",
      alt: "Image slot — add your workspace or lab photo",
    },
    {
      src: "",
      alt: "Image slot — add your build moment photo",
    },
  ],
};

export const hackshastraEvents: HackShastraEvent[] = [
  {
    id: "windeck-release",
    title: "WinDeck — PC Control Suite",
    date: "2025",
    location: "Flutter + Electron.js",
    category: "Desktop & Mobile",
    role: "Creator & Developer",
    description:
      "An encrypted, ultra-low-latency wireless touch-screen control deck connecting Android smartphones to Windows PCs over local Wi-Fi.",
    image: "",
    imageAlt: "WinDeck preview slot",
    href: "https://website-fawn-nine-99.vercel.app/",
  },
  {
    id: "spiddyweb-release",
    title: "SpiddyWeb",
    date: "2025",
    location: "Python / Django / Vercel",
    category: "Web App",
    role: "Creator & Developer",
    description:
      "Anonymous temporary file sharing up to 2GB protected by a 6-digit PIN with automatic 24-hour expiration.",
    image: "",
    imageAlt: "SpiddyWeb preview slot",
    href: "https://spiddy-web.vercel.app",
  },
  {
    id: "codedoctor-release",
    title: "CodeDoctor",
    date: "2025",
    location: "VS Code Marketplace",
    category: "Extension",
    role: "Creator & Developer",
    description:
      "AI-powered error explainer and one-click fixer built inside the VS Code sidebar.",
    image: "",
    imageAlt: "CodeDoctor preview slot",
    href: "https://marketplace.visualstudio.com/items?itemName=satbhai444.codedoctor",
  },
  {
    id: "lazyreadme-release",
    title: "LazyReadme",
    date: "2025",
    location: "VS Code Marketplace",
    category: "Extension",
    role: "Creator & Developer",
    description:
      "Right-click any folder in VS Code to generate a complete README.md using Google Gemini AI.",
    image: "",
    imageAlt: "LazyReadme preview slot",
    href: "https://marketplace.visualstudio.com/items?itemName=satbhai444.lazyreadme",
  },
];

export const hackshastraFounders = [
  {
    name: "Flutter & Dart",
    firstName: "Flutter",
    lastName: "Mobile",
    initial: "F",
    image: "",
    isTanmay: false,
  },
  {
    name: "React & Vite",
    firstName: "React",
    lastName: "Web",
    initial: "R",
    image: "",
    isTanmay: false,
  },
  {
    name: "Darshan Satbhai",
    firstName: "Darshan",
    lastName: "Satbhai",
    initial: "D",
    image: "",
    isTanmay: true,
  },
  {
    name: "Node & Firebase",
    firstName: "Node",
    lastName: "Backend",
    initial: "N",
    image: "",
    isTanmay: false,
  },
  {
    name: "AI & Prompts",
    firstName: "Gemini",
    lastName: "AI Lab",
    initial: "A",
    image: "",
    isTanmay: false,
  },
];
