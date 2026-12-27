import type { Hackathon } from "@/lib/validators/schemas";

type EventResearch = {
  id: string;
  name: string;
  organizer: string;
  role: Hackathon["role"];
  date: string;
  location: string;
  officialUrl: string;
};

/** Exact source identities keep researched details from surviving unrelated admin edits. */
const eventResearch: EventResearch[] = [];

function researchFor(event: Hackathon): EventResearch | undefined {
  return eventResearch.find(
    (entry) =>
      entry.id === event.id &&
      entry.name === event.name &&
      entry.organizer === event.organizer &&
      entry.role === event.role &&
      entry.date === event.date,
  );
}

export function safeHackathonLink(value?: string): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : undefined;
  } catch {
    return undefined;
  }
}

/** Research: docs/hackathons-research.md. Conflicting months stay absent;
 * the original, editable source records are never overwritten. */
export function hackathonDisplayDate(event: Hackathon): string | undefined {
  if (researchFor(event)?.id === "xgMMRuZ_ZHn-VH5kj-xbk") return "2026";
  return event.date.trim() || undefined;
}

export function getHackathonContext(event: Hackathon):
  | {
      location: string;
      officialUrl: string;
    }
  | undefined {
  const research = researchFor(event);
  return research
    ? { location: research.location, officialUrl: research.officialUrl }
    : undefined;
}

/** Preserve supplied posts except the specifically disputed NexHack edition link. */
export function getHackathonSource(event: Hackathon):
  | {
      href: string;
      label: string;
    }
  | undefined {
  const research = researchFor(event);
  if (
    research?.id === "xgMMRuZ_ZHn-VH5kj-xbk" &&
    event.link === "https://www.instagram.com/p/Dcnhm6IBGN1/"
  ) {
    return { href: research.officialUrl, label: "Official event" };
  }
  const href = safeHackathonLink(event.link);
  if (href) return { href, label: "View event post" };
  // An explicitly removed link remains removed in the public page.
  return undefined;
}
