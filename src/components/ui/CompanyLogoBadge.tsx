import React from "react";
import Image from "next/image";

interface CompanyLogoBadgeProps {
  src: string;
  alt: string;
  logoBg: "light" | "dark" | "cover";
  size?: "sm" | "md" | "lg";
}

export function CompanyLogoBadge({ src, alt, logoBg, size = "md" }: CompanyLogoBadgeProps) {
  const dimensions = {
    sm: "h-8 w-8 rounded-lg",
    md: "h-12 w-12 rounded-xl",
    lg: "h-14 w-14 rounded-2xl",
  }[size];

  const bgStyles = {
    light: "bg-white p-1.5 ring-1 ring-zinc-200/80 dark:ring-white/15",
    dark: "bg-zinc-950 p-1.5 ring-1 ring-zinc-800 dark:ring-white/15",
    cover: "overflow-hidden ring-1 ring-zinc-200/80 dark:ring-white/15",
  }[logoBg];

  return (
    <div className={`relative shrink-0 flex items-center justify-center ${dimensions} ${bgStyles}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="64px"
        className={logoBg === "cover" ? "object-cover rounded-[inherit]" : "object-contain p-1"}
      />
    </div>
  );
}
