import { hackshastra, hackshastraFounders } from "@/data/hackshastra";
import { isCloudinaryImageUrl } from "@/lib/cloudinary/image-url";
import type {
  HackShastraBoardMoment,
  HackShastraFounderImage,
  HackShastraImagesConfig,
  HackShastraStoryPhoto,
} from "@/lib/validators/schemas";

export type ResolvedHackShastraImages = {
  logo: string;
  storyPhotos: HackShastraStoryPhoto[];
  boardMoments: HackShastraBoardMoment[];
  founders: HackShastraFounderImage[];
};

const isValidSlotUrl = (url: string) => url === "" || url.startsWith("/") || isCloudinaryImageUrl(url);

export function getDefaultHackShastraImages(): ResolvedHackShastraImages {
  return {
    logo: hackshastra.logo,
    storyPhotos: [
      {
        id: "lab-story-1",
        url: hackshastra.arena,
        alt: "Image slot — add your workspace or app photo",
        label: "BUILT END TO END",
        title: "Ideas into products.",
      },
      {
        id: "lab-story-2",
        url: hackshastra.celebration,
        alt: "Image slot — add your project milestone photo",
        label: "SHIPPED, ITERATED",
        title: "Small starts. Real tools.",
      },
    ],
    boardMoments: hackshastra.moments.map((moment, index) => ({
      id: `lab-board-${index + 1}`,
      url: moment.src,
      alt: moment.alt,
    })),
    founders: hackshastraFounders.map((founder, index) => ({
      id: `lab-stack-${index + 1}`,
      name: founder.name,
      firstName: founder.firstName,
      lastName: founder.lastName,
      initial: founder.initial,
      url: founder.image,
      isTanmay: founder.isTanmay,
    })),
  };
}

export function resolveHackShastraImages(
  configured?: HackShastraImagesConfig | null,
): ResolvedHackShastraImages {
  const defaults = getDefaultHackShastraImages();
  const logo =
    configured?.logo && isValidSlotUrl(configured.logo)
      ? configured.logo
      : defaults.logo;

  const storyPhotos =
    configured?.storyPhotos?.filter((item) => isValidSlotUrl(item.url)) ?? [];
  const boardMoments =
    configured?.boardMoments?.filter((item) => isValidSlotUrl(item.url)) ?? [];
  const founders =
    configured?.founders?.filter((item) => isValidSlotUrl(item.url)) ?? [];

  return {
    logo,
    storyPhotos: storyPhotos.length > 0 ? storyPhotos : defaults.storyPhotos,
    boardMoments: boardMoments.length > 0 ? boardMoments : defaults.boardMoments,
    founders: founders.length > 0 ? founders : defaults.founders,
  };
}
