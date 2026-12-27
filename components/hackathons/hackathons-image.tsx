"use client";
import Image from "next/image";
import { cloudinaryLoader } from "@/lib/cloudinary/urls";

export default function HackathonsImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 767px) 100vw, 50vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!src) {
    return (
      <div
        className={`hk-image absolute inset-0 flex items-center justify-center border border-dashed border-[#361e22]/20 bg-[#efe6de] p-4 text-center font-mono text-[10px] tracking-[0.16em] text-[#72554e] uppercase ${className}`}
        role="img"
        aria-label={alt || "Photo slot"}
      >
        <span>Photo slot</span>
      </div>
    );
  }
  return (
    <Image
      loader={cloudinaryLoader}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`hk-image ${className}`}
    />
  );
}
