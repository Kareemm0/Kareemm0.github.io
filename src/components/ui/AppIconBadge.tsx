import React from "react";
import Image from "next/image";
import { Layers, Smartphone } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface AppIconBadgeProps {
  iconType: ProjectItem["iconType"];
  iconImage?: string;
  name: string;
  size?: "sm" | "md" | "lg";
}

export function AppIconBadge({ iconType, iconImage, name, size = "md" }: AppIconBadgeProps) {
  const sizeClasses = {
    sm: "h-10 w-10 rounded-xl text-sm",
    md: "h-12 w-12 rounded-2xl text-base",
    lg: "h-16 w-16 rounded-[1.25rem] text-xl",
  }[size];

  if ((iconType === "jiran" || iconType === "cafista" || iconType === "islamy") && iconImage) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden ${sizeClasses} bg-white shadow-md ring-1 ring-zinc-200 dark:ring-white/15`}
      >
        <Image src={iconImage} alt={`${name} logo`} fill sizes="64px" className="object-contain" />
      </div>
    );
  }

  if (iconType === "flutter" && iconImage) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden ${sizeClasses} bg-white shadow-md ring-1 ring-zinc-200 dark:ring-white/15`}
      >
        <Image src={iconImage} alt={`${name} logo`} fill sizes="64px" className="object-contain p-1" />
      </div>
    );
  }

  if (iconType === "jiran") {
    return (
      <div
        className={`relative shrink-0 flex items-center justify-center ${sizeClasses} bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-900 text-white shadow-md ring-1 ring-white/20`}
        aria-label={`${name} icon`}
      >
        <div className="flex flex-col items-center leading-none">
          <span className="font-bold tracking-tight">ج</span>
          <span className="mt-0.5 h-1 w-1 rounded-full bg-amber-300" />
        </div>
      </div>
    );
  }

  if (iconType === "cafista" && iconImage) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden ${sizeClasses} bg-[#3b101d] shadow-md ring-1 ring-zinc-200 dark:ring-white/15`}
      >
        <Image src={iconImage} alt={`${name} logo`} fill sizes="64px" className="object-cover" />
      </div>
    );
  }

  if (iconType === "islamy") {
    return (
      <div
        className={`relative shrink-0 flex items-center justify-center ${sizeClasses} bg-gradient-to-br from-emerald-700 via-emerald-800 to-teal-950 text-amber-300 shadow-md ring-1 ring-emerald-400/25`}
        aria-label={`${name} icon`}
      >
        <span className="font-bold tracking-tight">إسلامي</span>
      </div>
    );
  }

  if (iconType === "parajob" && iconImage) {
    return (
      <div
        className={`relative shrink-0 flex items-center justify-center ${sizeClasses} bg-zinc-950 p-1.5 shadow-md ring-1 ring-zinc-800 dark:ring-white/15`}
      >
        <Image src={iconImage} alt={`${name} logo`} fill sizes="64px" className="object-contain p-1.5" />
      </div>
    );
  }

  if ((iconType === "tot" || iconType === "appifymisr") && iconImage) {
    return (
      <div
        className={`relative shrink-0 flex items-center justify-center ${sizeClasses} bg-white p-1.5 shadow-sm ring-1 ring-zinc-200 dark:ring-white/15`}
      >
        <Image src={iconImage} alt={`${name} logo`} fill sizes="64px" className="object-contain p-1.5" />
      </div>
    );
  }

  if (iconType === "compose") {
    return (
      <div
        className={`relative shrink-0 flex items-center justify-center ${sizeClasses} bg-gradient-to-br from-emerald-500/20 via-teal-500/15 to-zinc-900 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/30`}
      >
        <Layers className="h-5 w-5" />
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 flex items-center justify-center ${sizeClasses} bg-gradient-to-br from-blue-500/20 via-sky-500/10 to-zinc-900/40 text-blue-600 dark:text-sky-400 ring-1 ring-blue-500/25`}
    >
      <Smartphone className="h-5 w-5" />
    </div>
  );
}
