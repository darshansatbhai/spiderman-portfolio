import { isCloudinaryImageUrl } from "@/lib/cloudinary/image-url";
import {
  aboutPageSchema,
  type AboutPageContent,
} from "@/lib/validators/schemas";

const defaultAboutPageContent: AboutPageContent = {
  practice: {
    title: "The work.",
    subtitle: "And what goes",
    accent: "into it.",
    note: "Solid fundamentals, fluid interaction, and AI-augmented speed.",
    chapters: [
      {
        label: "Engineering",
        title: "Build the",
        accent: "whole thing.",
        body: "From WinDeck’s AES-256 encrypted Flutter + Electron.js PC control suite to SpiddyWeb and VS Code extensions like CodeDoctor, I connect responsive interfaces, APIs, and native capabilities through to launch.",
        details: ["Flutter, React & Node.js", "Interfaces → APIs → deployment"],
        caption: "Ideas become working products.",
      },
      {
        label: "Interaction",
        title: "Sweat the",
        accent: "small things.",
        body: "On projects like Lumina Fitness and My 3D Portfolio, motion and feel matter as much as the code underneath. I focus on responsive layouts, smooth transitions, and crisp performance across screen sizes.",
        details: ["Motion & 3D interfaces", "Performance & visual polish"],
        caption: "The details are part of the experience.",
      },
      {
        label: "AI Workflows",
        title: "Ship at",
        accent: "full speed.",
        body: "By integrating Gemini, GPT, and Claude into my engineering workflow, I accelerate prototyping, build developer tools like LazyReadme, and iterate rapidly while keeping code clean and modular.",
        details: ["Prompt engineering & LLMs", "Rapid prototyping & iteration"],
        caption: "Human taste. AI velocity.",
      },
    ],
  },
  community: {
    title: "Better,",
    accent: "by doing.",
    lead: "Every internship, extension, and side project taught me something real.",
    body: "While studying B.Sc. IT at Shreyarth University in Ahmedabad, I completed summer internships in Web Development and Flutter at Praxinfo and kept shipping — from wireless PC utilities to 3D browser games and VS Code extensions.",
    noteTitle: "Turning curiosity into",
    noteAccent: "shipped tools.",
    noteBody:
      "Sometimes it’s an encrypted local socket on Wi-Fi. Sometimes it’s a one-click AI README generator. I enjoy solving practical problems end to end.",
    impactText:
      "Through internships, open-source repositories, and hands-on product experiments. Building every day keeps me sharper.",
    archiveTitle: "A few milestones\nfrom my journey.",
  },
  experience: {
    title: "Learning",
    accent: "by building.",
    body: "From Praxinfo internships in Ahmedabad to independent cross-platform builds. Each step has pushed me to own the full experience.",
  },
  contact: {
    title: "Have something",
    accent: "in mind?",
    body: "A mobile app to build, a web product to shape,\nor an idea worth talking through.",
  },
};

export function createDefaultAboutPageContent(): AboutPageContent {
  return aboutPageSchema.parse(defaultAboutPageContent);
}

export function resolveAboutPageContent(value: unknown): AboutPageContent {
  const parsed = aboutPageSchema.safeParse(value);
  return parsed.success ? parsed.data : createDefaultAboutPageContent();
}

export function hasSafeAboutPageImageUrls(value: unknown): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const practice = (value as Record<string, unknown>).practice;
  if (practice === undefined) return true;
  if (!practice || typeof practice !== "object" || Array.isArray(practice))
    return false;
  const chapters = (practice as Record<string, unknown>).chapters;
  if (chapters === undefined) return true;
  if (!Array.isArray(chapters)) return false;
  return chapters.every((chapter) => {
    if (!chapter || typeof chapter !== "object" || Array.isArray(chapter))
      return false;
    const image = (chapter as Record<string, unknown>).image;
    if (image === undefined || image === null) return true;
    if (typeof image !== "object" || Array.isArray(image)) return false;
    const url = (image as Record<string, unknown>).url;
    return typeof url === "string" && (url === "" || url.startsWith("/") || isCloudinaryImageUrl(url));
  });
}
