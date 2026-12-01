import React from "react";
import { ExternalLink, FolderDown, Github, Globe } from "lucide-react";

interface StoreLinksProps {
  playStore?: string;
  appStore?: string;
  github?: string;
  driveDemo?: string;
  website?: string;
  compact?: boolean;
}

export function StoreLinks({
  playStore,
  appStore,
  github,
  driveDemo,
  website,
  compact = false,
}: StoreLinksProps) {
  const baseBtn = compact
    ? "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors"
    : "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all";

  return (
    <div className="flex flex-wrap items-center gap-2" onClick={(e) => e.stopPropagation()}>
      {appStore && (
        <a
          href={appStore}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseBtn} border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800 dark:border-white/20 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5 fill-current">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3Z" />
          </svg>
          <span>App Store</span>
        </a>
      )}

      {playStore && (
        <a
          href={playStore}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseBtn} border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/[0.12]`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5 fill-current">
            <path d="M3.61 1.814 13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .61-.92Zm10.89 10.893 2.302 2.302-10.937 6.333 8.635-8.635Zm3.199-3.198 2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491ZM5.864 2.658 16.802 8.99l-2.303 2.303-8.635-8.635Z" />
          </svg>
          <span>Google Play</span>
        </a>
      )}

      {driveDemo && (
        <a
          href={driveDemo}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseBtn} border-emerald-500/30 bg-emerald-500/10 text-emerald-800 hover:bg-emerald-500/20 dark:text-emerald-300`}
        >
          <FolderDown className="h-3.5 w-3.5" />
          <span>App Build / Showcase</span>
        </a>
      )}

      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseBtn} border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:bg-white/10`}
        >
          <Github className="h-3.5 w-3.5" />
          <span>Source Code</span>
        </a>
      )}

      {website && (
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseBtn} border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/10`}
        >
          <Globe className="h-3.5 w-3.5" />
          <span>Website</span>
          <ExternalLink className="h-3 w-3 opacity-60" />
        </a>
      )}
    </div>
  );
}
