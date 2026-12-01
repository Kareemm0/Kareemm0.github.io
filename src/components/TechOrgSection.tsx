"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Building2, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { projects, type ProjectItem } from "@/data/portfolio";
import { AppIconBadge } from "@/components/ui/AppIconBadge";
import { CompanyLogoBadge } from "@/components/ui/CompanyLogoBadge";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { StoreLinks } from "@/components/ui/StoreBadges";

interface TechOrgSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function TechOrgSection({ onSelectProject }: TechOrgSectionProps) {
  const techOrgProjects = projects.filter((p) => p.techOrgProject);
  const [screenIndices, setScreenIndices] = useState<Record<string, number>>({
    cafista: 1,
    jiran: 0,
  });

  const stepScreen = (id: string, total: number, delta: number) => {
    setScreenIndices((prev) => ({
      ...prev,
      [id]: ((prev[id] ?? 0) + delta + total) % total,
    }));
  };

  // Show Cafista first here since Jiran already received the hero spotlight right above, while keeping both under Tech Org!
  const orderedProjects = [...techOrgProjects].sort((a, b) =>
    a.id === "cafista" ? -1 : b.id === "cafista" ? 1 : 0
  );

  return (
    <section
      id="tech-org"
      className="scroll-mt-20 border-t border-zinc-200/70 py-20 sm:py-28 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Partner Context Banner */}
        <div className="rounded-3xl border border-zinc-200/90 bg-gradient-to-br from-zinc-50 via-white to-blue-50/40 p-6 sm:p-8 dark:border-white/10 dark:from-zinc-900/90 dark:via-zinc-900/60 dark:to-blue-950/20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <CompanyLogoBadge
                src="/images/companies/techorg.jpg"
                alt="Tech Org logo"
                logoBg="cover"
                size="lg"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11.5px] font-semibold text-blue-700 dark:text-blue-300">
                    <Building2 className="h-3 w-3" />
                    Freelance Engineering Collaboration
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                  Tech Org Commercial Applications
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                  Commercial iOS and Android products engineered during my freelance collaboration with{" "}
                  <a
                    href="https://tec-org.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-zinc-900 underline-offset-4 hover:underline dark:text-white"
                  >
                    Tech Org (منظمة التقنية)
                  </a>
                  —delivering production applications across hospitality/lifestyle discovery and on-demand home services in Saudi Arabia. Published under Tech Org&apos;s official store accounts.
                </p>
              </div>
            </div>

            <a
              href="https://tec-org.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 lg:self-center dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/10"
            >
              <span>Visit Tech Org</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Tech Org Project Cards */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {orderedProjects.map((project, idx) => {
            const activeScreen = screenIndices[project.id] ?? 0;
            const currentShot = project.screenshots[activeScreen];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onClick={() => onSelectProject(project)}
                className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-card-light transition-all hover:border-zinc-300 sm:p-8 dark:border-white/10 dark:bg-zinc-900/60 dark:shadow-none dark:hover:border-white/20"
              >
                <div>
                  {/* Card Top Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <AppIconBadge
                        iconType={project.iconType}
                        iconImage={project.iconImage}
                        name={project.name}
                        size="md"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-bold text-zinc-950 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                            {project.name}
                          </h3>
                          {project.arabicName && (
                            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                              ({project.arabicName})
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          {project.category} · Tech Org Client Product
                        </p>
                      </div>
                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors group-hover:border-zinc-900 group-hover:bg-zinc-900 group-hover:text-white dark:border-white/10 dark:text-zinc-400 dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-zinc-950">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Interactive Phone Stage */}
                  {currentShot && (
                    <div
                      className="mt-6 rounded-2xl border border-zinc-200/70 bg-zinc-50/80 p-5 dark:border-white/[0.06] dark:bg-zinc-950/60"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div
                        onClick={() => onSelectProject(project)}
                        className="w-[210px] mx-auto cursor-pointer transition-transform duration-300 hover:scale-[1.02] sm:w-[225px]"
                      >
                        <PhoneMockup
                          src={currentShot.src}
                          alt={`${project.name} — ${currentShot.label}`}
                        />
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          aria-label={`Previous ${project.name} screenshot`}
                          onClick={() => stepScreen(project.id, project.screenshots.length, -1)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <span className="truncate text-xs font-medium text-zinc-600 dark:text-zinc-300">
                          {currentShot.label} ({activeScreen + 1}/{project.screenshots.length})
                        </span>
                        <button
                          type="button"
                          aria-label={`Next ${project.name} screenshot`}
                          onClick={() => stepScreen(project.id, project.screenshots.length, 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Description & My Technical Contributions */}
                  <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.description}
                  </p>

                  <div className="mt-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      My Technical Contributions
                    </p>
                    {project.contributions.slice(0, 3).map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer: Tech Tags + Official Store Links */}
                <div className="mt-6 border-t border-zinc-200/80 pt-5 dark:border-white/10">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11.5px] text-zinc-700 dark:bg-white/[0.05] dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <StoreLinks
                    appStore={project.links.appStore}
                    playStore={project.links.playStore}
                    compact
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
