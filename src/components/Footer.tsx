import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-white py-10 dark:border-white/[0.08] dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-900 font-mono text-[10.5px] font-bold text-white dark:bg-white dark:text-zinc-950">
            KM
          </span>
          <span>
            © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.title}
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
