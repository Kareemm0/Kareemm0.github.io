"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, Calendar, ExternalLink, MapPin } from "lucide-react";
import {
  experiences,
  projects,
  type ExperienceCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { CompanyLogoBadge } from "@/components/ui/CompanyLogoBadge";

const categories: ("All" | ExperienceCategory)[] = [
  "All",
  "Full-Time",
  "Freelance",
  "Part-Time",
  "Teaching & Mentoring",
];

const categoryBadgeStyles: Record<ExperienceCategory, string> = {
  "Full-Time":
    "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  Freelance:
    "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  "Part-Time":
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "Teaching & Mentoring":
    "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
};

interface ExperienceSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ExperienceSection({ onSelectProject }: ExperienceSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ExperienceCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? experiences
      : experiences.filter((exp) => exp.category === selectedCategory);

  return (
    <section id="experience" className="scroll-mt-20 border-t border-zinc-200/70 py-20 sm:py-28 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Pills */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Career Timeline
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              Professional Experience
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Full-time engineering roles, commercial freelance collaboration with Tech Org, part-time delivery, and technical instruction.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter experience by type">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-zinc-900 text-white shadow-sm dark:bg-white dark:text-zinc-950"
                      : "border border-zinc-200/80 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mt-14 space-y-8 before:absolute before:bottom-4 before:left-6 before:top-4 before:hidden before:w-px before:bg-zinc-200 md:before:block dark:before:bg-white/10">
          {filtered.map((exp, idx) => {
            const relatedProjects = exp.relatedProjectIds
              .map((pid) => projects.find((p) => p.id === pid))
              .filter((p): p is ProjectItem => Boolean(p));

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative md:pl-16"
              >
                {/* Timeline Dot */}
                <div className="absolute left-[18px] top-7 hidden h-3.5 w-3.5 rounded-full border-2 border-blue-600 bg-white md:block dark:border-blue-400 dark:bg-zinc-950" />

                <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-card-light transition-colors hover:border-zinc-300 sm:p-8 dark:border-white/[0.08] dark:bg-zinc-900/55 dark:shadow-none dark:hover:border-white/15">
                  {/* Top Metadata Row */}
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      <CompanyLogoBadge
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        logoBg={exp.logoBg}
                        size="lg"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold tracking-tight text-zinc-950 sm:text-xl dark:text-white">
                            {exp.position}
                          </h3>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${categoryBadgeStyles[exp.category]}`}
                          >
                            {exp.category}
                          </span>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-zinc-800 hover:text-blue-600 dark:text-zinc-200 dark:hover:text-blue-400"
                          >
                            <span>{exp.company}</span>
                            <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                          </a>
                          <span className="text-zinc-300 dark:text-zinc-700">•</span>
                          <span className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                            <Briefcase className="h-3.5 w-3.5" />
                            {exp.employmentType}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 sm:flex-col sm:items-end sm:gap-1 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono font-medium text-zinc-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200">
                        <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                        {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {exp.summary}
                  </p>

                  {/* Responsibilities & Key Highlights */}
                  <div className="mt-5 grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Responsibilities & Engineering Scope
                      </p>
                      <ul className="mt-2.5 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {exp.responsibilities.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-4 lg:col-span-4 dark:border-white/[0.06] dark:bg-white/[0.02]">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          Key Outcomes
                        </p>
                        <ul className="mt-2 space-y-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                          {exp.achievements.map((ach, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {relatedProjects.length > 0 && (
                        <div className="mt-4 border-t border-zinc-200/80 pt-3 dark:border-white/[0.08]">
                          <p className="text-[11.5px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            Related Applications
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {relatedProjects.map((proj) => (
                              <button
                                key={proj.id}
                                type="button"
                                onClick={() => onSelectProject(proj)}
                                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-blue-400/40 dark:hover:text-blue-400"
                              >
                                <span>{proj.name}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-200/70 pt-4 dark:border-white/[0.06]">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-[11.5px] text-zinc-700 dark:bg-white/[0.05] dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
