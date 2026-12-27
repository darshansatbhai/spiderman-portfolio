// One preferred origin for metadata, search files and permanent host redirects.
export const SITE_URL = "https://darshan-spiderman-portfolio.vercel.app";
export const SITE_NAME = "Darshan Satbhai";
export const HOME_SOCIAL_IMAGE_PATH = "/icon.svg";
export const SITE_ALIASES: string[] = [];

export function siteUrl(path = "/") {
  return `${SITE_URL}${path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`}`;
}

export const publicPages = {
  home: {
    path: "/",
    label: "Home",
    title: "Darshan Satbhai | Flutter & React Developer",
    description:
      "Darshan Satbhai is a Flutter & React developer based in Ahmedabad, Gujarat, building high-performance mobile, desktop, and web apps with modern AI workflows.",
  },
  about: {
    path: "/about",
    label: "About",
    title: "About Darshan Satbhai | Flutter & React Developer",
    description:
      "Meet Darshan Satbhai — a B.Sc. IT student at Shreyarth University and Flutter & React developer in Ahmedabad. Explore his internships, stack, and building philosophy.",
  },
  projects: {
    path: "/projects",
    label: "Projects",
    title: "Projects | Darshan Satbhai",
    description:
      "Explore Darshan Satbhai’s projects: WinDeck, Lumina Fitness, SpiddyWeb, CodeDoctor, LazyReadme, Urban Runner, Solar System Explorer, and My 3D Portfolio.",
  },
  hackathons: {
    path: "/hackathons",
    label: "Milestones",
    title: "Milestones & Highlights | Darshan Satbhai",
    description:
      "A journal of internships, shipped products, VS Code Marketplace launches, and engineering milestones from Darshan Satbhai.",
  },
  hackshastra: {
    path: "/hackshastra",
    label: "Build Lab",
    title: "Build Lab & Releases | Darshan Satbhai",
    description:
      "Inside Darshan Satbhai’s AI-augmented build lab — cross-platform apps, developer tools, desktop utilities, and open-source releases.",
  },
  contact: {
    path: "/contact",
    label: "Contact",
    title: "Contact Darshan Satbhai | Projects & Collaborations",
    description:
      "Contact Darshan Satbhai for Flutter mobile apps, React web projects, or collaborations. Find his email and official profiles.",
  },
} as const;

export type PublicPage = keyof typeof publicPages;
