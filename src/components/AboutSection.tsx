"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, ExternalLink, Globe2, ShieldCheck, Smartphone } from "lucide-react";
import { experiences, personalInfo } from "@/data/portfolio";
import { CompanyLogoBadge } from "@/components/ui/CompanyLogoBadge";

const pillarIcons = [Code2, ShieldCheck, Smartphone];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-zinc-200/70 py-20 sm:py-28 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            About Me
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Engineering mobile products built to last in production
          </h2>
        </div>

        {/* Narrative + Engineering Philosophy Grid */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="space-y-5 text-base leading-relaxed text-zinc-600 lg:col-span-7 dark:text-zinc-400"
          >
            {personalInfo.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            {/* Languages & Market Focus */}
            <div className="mt-6 flex flex-wrap gap-3 pt-3">
              {personalInfo.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-2 text-xs dark:border-white/[0.08] dark:bg-white/[0.03]"
                >
                  <Globe2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">{lang.name}:</span>
                  <span className="text-zinc-600 dark:text-zinc-400">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Philosophy Cards */}
          <div className="space-y-4 lg:col-span-5">
            {personalInfo.philosophyPillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-card-light dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-none"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">{pillar.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Companies & Organizations Strip */}
        <div className="mt-16 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-6 dark:border-white/[0.08] dark:bg-white/[0.02]">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Organizations, Partners & Academies Collaborated With
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {experiences.map((exp) => (
              <a
                key={exp.id}
                href={exp.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-zinc-200/80 bg-white p-3 transition-all hover:border-zinc-300 hover:shadow-sm dark:border-white/[0.08] dark:bg-zinc-900/70 dark:hover:border-white/20"
              >
                <CompanyLogoBadge src={exp.logo} alt={exp.company} logoBg={exp.logoBg} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                    {exp.company.replace(" (منظمة التقنية)", "")}
                  </p>
                  <p className="truncate text-[11.5px] text-zinc-500 dark:text-zinc-400">{exp.category}</p>
                </div>
                <ExternalLink className="h-3 w-3 shrink-0 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
