"use client";

import Image from "next/image";
import { useState } from "react";
import { cloudinaryLoader } from "@/lib/cloudinary/urls";

/** Keep official artwork intact; Cloudinary only resizes and compresses it. */
export default function BrandImage({
  src,
  alt,
  sizes,
  className = "object-cover",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  if (!src || failedSource === src) {
    return (
      <div
        className="hs-image-fallback absolute inset-0 flex items-center justify-center border border-dashed border-current/25 p-8 text-center"
        role="img"
        aria-label={alt || "Image slot"}
      >
        <span className="max-w-64 text-xs tracking-[0.14em] uppercase opacity-75">
          {!src ? "Image slot" : alt}
        </span>
      </div>
    );
  }
  return (
    <Image
      src={src}
      loader={cloudinaryLoader}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={className}
      onError={() => setFailedSource(src)}
    />
  );
}
