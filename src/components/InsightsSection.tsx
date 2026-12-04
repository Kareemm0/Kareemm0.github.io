"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  ExternalLink,
  PlayCircle,
  Video,
  X,
} from "lucide-react";
import { videosAndArticles, type ContentInsightItem } from "@/data/portfolio";

export function InsightsSection() {
  const [filter, setFilter] = useState<"all" | "video" | "article">("all");
  const [activeArticle, setActiveArticle] = useState<ContentInsightItem | null>(null);

  const items =
    filter === "all"
      ? videosAndArticles
      : videosAndArticles.filter((item) => item.type === filter);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeArticle]);

  const handleCardAction = (item: ContentInsightItem) => {
    if (item.articleBody && item.articleBody.length > 0) {
      setActiveArticle(item);
    } else if (item.externalUrl) {
      window.open(item.externalUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="insights"
      className="scroll-mt-20 border-t border-zinc-200/70 py-20 sm:py-28 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Knowledge Sharing
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              Videos, Walkthroughs & Technical Articles
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              App build showcases, mentorship sessions from ICTHUB Egypt, and architectural notes from shipping production Flutter and native Android apps.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter videos and articles">
            {[
              { id: "all" as const, label: "All Content" },
              { id: "video" as const, label: "Videos & Walkthroughs" },
              { id: "article" as const, label: "Technical Articles" },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-zinc-900 text-white shadow-sm dark:bg-white dark:text-zinc-950"
                      : "border border-zinc-200/80 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const isVideo = item.type === "video";
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.38, delay: idx * 0.05 }}
                onClick={() => handleCardAction(item)}
                className={`group flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-card-light transition-all hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-900/60 dark:shadow-none dark:hover:border-white/20 ${
                  item.thumbnail ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  {item.thumbnail && (
                    <div className="relative h-52 w-full overflow-hidden border-b border-zinc-200/70 bg-zinc-950 sm:h-64 dark:border-white/[0.08]">
                      <Image
                        src={item.thumbnail}
                        alt={item.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 720px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                        <PlayCircle className="h-4 w-4 text-emerald-400" />
                        <span>{item.externalLabel || "Watch Walkthrough"}</span>
                      </div>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${
                          isVideo
                            ? "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                            : "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300"
                        }`}
                      >
                        {isVideo ? (
                          <Video className="h-3 w-3" />
                        ) : (
                          <BookOpen className="h-3 w-3" />
                        )}
                        {isVideo ? "Video / Walkthrough" : "Technical Article"}
                      </span>

                      <span className="inline-flex items-center gap-1 font-mono text-[11.5px] text-zinc-500 dark:text-zinc-400">
                        <Clock className="h-3 w-3" />
                        {item.durationOrReadTime}
                      </span>
                    </div>

                    <p className="mt-3 font-mono text-[11.5px] text-zinc-500 dark:text-zinc-400">
                      {item.category} · {item.date}
                    </p>

                    <h3 className="mt-1.5 text-lg font-bold tracking-tight text-zinc-950 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-zinc-200/70 px-6 py-4 dark:border-white/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10.5px] text-zinc-700 dark:bg-white/[0.05] dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-zinc-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    <span>{item.articleBody ? "Read Article" : "Open"}</span>
                    {item.articleBody ? (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    ) : (
                      <ExternalLink className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md"
            />

            <motion.article
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-10 dark:border-white/15 dark:bg-zinc-950"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="sticky right-0 top-0 float-right flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-10">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-blue-600 dark:text-blue-400">
                  <span>{activeArticle.category}</span>
                  <span>•</span>
                  <span>{activeArticle.durationOrReadTime}</span>
                </div>
                <h2
                  id="article-modal-title"
                  className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
                >
                  {activeArticle.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {activeArticle.subtitle}
                </p>
              </div>

              <div className="mt-8 space-y-7 border-t border-zinc-200/80 pt-7 dark:border-white/10">
                {activeArticle.articleBody?.map((section, idx) => (
                  <div key={idx} className="space-y-3">
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                      {section.heading}
                    </h3>
                    {section.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300"
                      >
                        {para}
                      </p>
                    ))}
                    {section.codeSnippet && (
                      <pre className="mt-3 overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200 dark:border-white/10 dark:bg-zinc-900">
                        <code>{section.codeSnippet.code}</code>
                      </pre>
                    )}
                  </div>
                ))}
              </div>

              {activeArticle.references && activeArticle.references.length > 0 && (
                <div className="mt-8 border-t border-zinc-200/80 pt-5 dark:border-white/10">
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                    References
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {activeArticle.references.map((reference) => (
                      <li key={reference.url}>
                        <a
                          href={reference.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 underline decoration-blue-500/40 underline-offset-4 hover:text-blue-600 dark:text-blue-300 dark:hover:text-blue-200"
                        >
                          <BookOpen className="h-4 w-4 shrink-0" />
                          {reference.title}
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-2 border-t border-zinc-200/80 pt-5 dark:border-white/10">
                {activeArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
