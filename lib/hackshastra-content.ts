import type { HackShastraEvent } from "@/components/hackshastra/event-archive";
import { hackshastraEvents } from "@/data/hackshastra";
import { isCloudinaryImageUrl } from "@/lib/cloudinary/image-url";
import type { CommunityEvent } from "@/lib/validators/schemas";

// Snapshot at research time, 5 November 2026. Do not derive this comparison
// from the editable JSON collection: a later rebuild must still honor edits.
const originalEvents: ReadonlyArray<
  Pick<CommunityEvent, "id" | "link" | "date" | "description">
> = [];

const originalsById = new Map(originalEvents.map((event) => [event.id, event]));
const researchByUrl = new Map(
  hackshastraEvents.map((event) => [event.href, event]),
);
const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function parseEventDate(value: string): Date | null {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value);
  if (!match) return null;
  const [, dayText, monthText, yearText] = match;
  const day = Number(dayText);
  const month = Number(monthText);
  const year = Number(yearText);
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  // Reject impossible dates rather than allowing JavaScript to roll them over.
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
}

function safeEventLink(value: string | undefined): string {
  if (!value) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? value
      : "";
  } catch {
    return "";
  }
}

/** One order for the editor and public archive; explicit moves override chronology. */
export function orderHackShastraEvents(
  records: readonly CommunityEvent[],
): CommunityEvent[] {
  return records
    .map((record, index) => ({
      record,
      index,
      date: parseEventDate(record.date),
    }))
    .sort((a, b) => {
      const aOrder = a.record.archiveOrder;
      const bOrder = b.record.archiveOrder;
      if (aOrder !== undefined || bOrder !== undefined) {
        if (aOrder === undefined) return 1;
        if (bOrder === undefined) return -1;
        if (aOrder !== bOrder) return aOrder - bOrder;
      }
      return (
        (a.date?.getTime() ?? Infinity) - (b.date?.getTime() ?? Infinity) ||
        a.index - b.index
      );
    })
    .map(({ record }) => record);
}

/** Reconcile the live admin collection with narrowly matched research notes. */
export function resolveHackShastraEvents(
  records: readonly CommunityEvent[],
): HackShastraEvent[] {
  const sorted = orderHackShastraEvents(
    records.filter((record) => record.isPublished !== false),
  ).map((record) => ({ record, date: parseEventDate(record.date) }));
  const reservedIds = new Set(sorted.map(({ record }) => record.id));
  const usedIds = new Set<string>();

  return sorted.map(({ record, date }) => {
    const original = originalsById.get(record.id);
    const research =
      original?.link && record.link === original.link
        ? researchByUrl.get(original.link)
        : undefined;
    // Usually IDs are unique already. Keep malformed/imported duplicates from
    // producing duplicate accordion regions without dropping their content.
    let id = record.id;
    let occurrence = 2;
    while (usedIds.has(id)) {
      do {
        id = `${record.id}--${occurrence++}`;
      } while (reservedIds.has(id));
    }
    usedIds.add(id);

    const image = record.image?.url ?? "";
    return {
      id,
      title: record.title,
      date:
        record.displayDate !== undefined
          ? record.displayDate
          : research && record.date === original?.date
            ? research.date
            : date
              ? dateFormatter.format(date)
              : record.date,
      location: record.venue,
      category: record.category ?? research?.category,
      role: record.role ?? research?.role ?? "Creator & Developer",
      description:
        research && record.description === original?.description
          ? research.description
          : record.description,
      image: image.startsWith("/") || isCloudinaryImageUrl(image) ? image : "",
      imageAlt: record.image?.alt,
      href: safeEventLink(record.link),
    };
  });
}
