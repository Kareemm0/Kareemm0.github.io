"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { projects, type ProjectItem } from "@/data/portfolio";
import { AppIconBadge } from "@/components/ui/AppIconBadge";
import { StoreLinks } from "@/components/ui/StoreBadges";

const filterOptions = [
  { id: "all", label: "All Applications" },
  { id: "published", label: "Live on App Stores" },
  { id: "Enterprise & Operations", label: "Enterprise & HR / Parking" },
  { id: "E-Commerce", label: "E-Commerce & Payments" },
  { id: "Events & Entertainment", label: "Events & Media" },
  { id: "On-Demand & Booking", label: "On-Demand & Booking" },
  { id: "kotlin", label: "Native Kotlin & Compose" },
];

interface OtherProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function OtherProjectsSection({ onSelectProject }: OtherProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState("all");

  // Projects beyond the screenshot-heavy showcase cards above, OR allow browsing all matching apps when filtering
  const additionalProjects = useMemo(() => {
    const base =
      activeFilter === "published"
        ? projects.filter((p) => Boolean(p.links.playStore || p.links.appStore))
        : projects.filter(
            (p) =>
              ![
                "jiran",
                "cafista",
                "islamy",
                "movieapp",
                "shahm-workshop-manager",
                "two-be",
                "ajylona",
              ].includes(p.id)
          );

    if (activeFilter === "all" || activeFilter === "published") return base;
    if (activeFilter === "kotlin") {
      return projects.filter((p) => p.technologies.includes("Kotlin"));
    }
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="more-projects"
      className="scroll-mt-20 border-t border-zinc-200/70 bg-zinc-50/50 py-20 sm:py-28 dark:border-white/[0.06] dark:bg-white/[0.01]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Production Archive
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              Enterprise, E-Commerce & Native Projects
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Additional commercial and native applications across job matching, smart parking, HR systems, automotive services, GCC e-commerce, and live events.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {filterOptions.map((opt) => {
            const active = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(opt.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-zinc-900 text-white shadow-sm dark:bg-white dark:text-zinc-950"
                    : "border border-zinc-200/80 bg-white text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {additionalProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              onClick={() => onSelectProject(project)}
              className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-card-light transition-all hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-900/60 dark:shadow-none dark:hover:border-white/20"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <AppIconBadge
                    iconType={project.iconType}
                    iconImage={project.iconImage}
                    name={project.name}
                    size="md"
                  />
                  <div className="flex items-center gap-2">
                    {project.period && (
                      <span className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11.5px] text-zinc-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400">
                        {project.period}
                      </span>
                    )}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors group-hover:border-zinc-900 group-hover:bg-zinc-900 group-hover:text-white dark:border-white/10 dark:text-zinc-400 dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-zinc-950">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <span className="font-mono text-[11.5px] font-medium text-blue-600 dark:text-blue-400">
                    {project.category}
                  </span>
                  <h3 className="mt-1 text-lg font-bold tracking-tight text-zinc-950 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>
                </div>

                {/* Top 2 Features */}
                <ul className="mt-4 space-y-1.5">
                  {project.features.slice(0, 2).map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="line-clamp-2">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer */}
              <div className="mt-6 border-t border-zinc-200/70 pt-4 dark:border-white/[0.06]">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10.5px] text-zinc-700 dark:bg-white/[0.05] dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.links.playStore ||
                  project.links.appStore ||
                  project.links.github ||
                  project.links.website ||
                  project.links.driveDemo) && (
                  <div className="mt-3.5">
                    <StoreLinks
                      playStore={project.links.playStore}
                      appStore={project.links.appStore}
                      github={project.links.github}
                      website={project.links.website}
                      driveDemo={project.links.driveDemo}
                      compact
                    />
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
