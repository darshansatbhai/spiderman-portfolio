"use client";

export default function SignatureReveal({
  className = "",
}: {
  imageSources?: string[];
  className?: string;
}) {
  return (
    <div
      className={`group/signature relative isolate w-full max-w-[20rem] text-(--theme-paper) md:max-w-md ${className}`}
      data-signature-state="complete"
      role="img"
      aria-label="Darshan Satbhai signature"
    >
      <div className="flex items-center gap-3 py-3">
        <span className="font-[Georgia,serif] text-3xl italic tracking-[-0.03em] text-[#fffaf7]/90 md:text-4xl">
          Darshan Satbhai
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#edbd83]" aria-hidden="true" />
      </div>
      <div className="h-px w-48 bg-[linear-gradient(90deg,rgba(237,189,131,0.7),transparent)]" aria-hidden="true" />
    </div>
  );
}
