import React from "react";
import Image from "next/image";

interface PhoneMockupProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

export function PhoneMockup({ src, alt, priority = false, className = "" }: PhoneMockupProps) {
  return (
    <div
      className={`relative mx-auto select-none rounded-[2.5rem] bg-zinc-900 p-[7px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)] ring-1 ring-white/15 dark:bg-zinc-950 dark:ring-white/20 ${className}`}
    >
      {/* Subtle titanium side buttons */}
      <span className="pointer-events-none absolute -left-[2.5px] top-24 h-8 w-[2.5px] rounded-l bg-zinc-700/80" />
      <span className="pointer-events-none absolute -left-[2.5px] top-36 h-12 w-[2.5px] rounded-l bg-zinc-700/80" />
      <span className="pointer-events-none absolute -right-[2.5px] top-28 h-14 w-[2.5px] rounded-r bg-zinc-700/80" />

      {/* Screen bezel */}
      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[2.1rem] bg-zinc-950">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 260px, 310px"
          className="object-cover object-top transition-transform duration-500"
        />
        {/* Subtle inner glass edge sheen */}
        <div className="pointer-events-none absolute inset-0 rounded-[2.1rem] ring-1 ring-inset ring-black/10 dark:ring-white/10" />
      </div>
    </div>
  );
}
