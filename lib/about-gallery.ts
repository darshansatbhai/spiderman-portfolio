import { hackathonMoments } from "@/data/hackathon-moments";
import { isCloudinaryImageUrl } from "@/lib/cloudinary/image-url";
import type { AboutMoment, ImageAsset, AboutPopOutConfig, AboutPopOutImage } from "@/lib/validators/schemas";
import { aboutMomentsSchema, aboutPopOutSchema, imageSchema } from "@/lib/validators/schemas";

const isValidSlotUrl = (url: string) => url === "" || url.startsWith("/") || isCloudinaryImageUrl(url);

export function resolveAboutPracticeImage(value: unknown): ImageAsset | undefined {
  const parsed = imageSchema.safeParse(value);
  if (!parsed.success || !isValidSlotUrl(parsed.data.url)) return undefined;
  return parsed.data;
}

export function createDefaultAboutMoments(): AboutMoment[] {
  return hackathonMoments.slice(0, 3).map((moment, index) => ({
    id: `about-story-${index + 1}`,
    url: moment.src,
    alt: moment.alt,
    title: moment.title,
    caption: moment.caption,
  }));
}

export function resolveAboutMoments(value: unknown): AboutMoment[] {
  const parsed = aboutMomentsSchema.safeParse(value);
  if (!parsed.success || !parsed.data.every((moment) => isValidSlotUrl(moment.url))) {
    return createDefaultAboutMoments();
  }
  return parsed.data;
}

export function createDefaultAboutPopOut(avatar?: ImageAsset | null): AboutPopOutConfig {
  const portrait = avatar && isValidSlotUrl(avatar.url)
    ? {
        id: "profile-avatar",
        url: avatar.url,
        publicId: avatar.publicId,
        alt: avatar.alt || "Darshan Satbhai",
      }
    : null;
  const moments: AboutPopOutImage[] = hackathonMoments.slice(0, 5).map((moment, index) => ({
    id: `moment-slot-${index + 1}`,
    url: moment.src,
    alt: moment.alt,
  }));
  const images = portrait ? [portrait, ...moments] : moments;
  return { centerId: portrait?.id || moments[0]?.id || "", images };
}

export function resolveAboutPopOut(
  value: unknown,
  avatar?: ImageAsset | null,
): AboutPopOutConfig {
  const parsed = aboutPopOutSchema.safeParse(value);
  if (!parsed.success) return createDefaultAboutPopOut(avatar);

  const images = parsed.data.images.filter((image) => isValidSlotUrl(image.url));
  const safe = aboutPopOutSchema.safeParse({ ...parsed.data, images });
  return safe.success ? safe.data : createDefaultAboutPopOut(avatar);
}
