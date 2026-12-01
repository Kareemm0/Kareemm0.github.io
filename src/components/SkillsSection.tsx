"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Layers, ServerCog, Smartphone, Wrench } from "lucide-react";
import { skillGroups } from "@/data/portfolio";

const groupIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "cross-platform": Smartphone,
  android: Layers,
  ios: Cpu,
  "architecture-backend": ServerCog,
};

const toolingItems = [
  "Google Play Console",
  "App Store Connect",
  "TestFlight",
  "Git & GitHub",
  "CI/CD Pipelines",
  "Figma",
  "Android Studio",
  "Xcode",
  "VS Code",
  "Jira & ClickUp",
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-zinc-200/70 bg-zinc-50/50 py-20 sm:py-28 dark:border-white/[0.06] dark:bg-white/[0.01]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Technical Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Mobile Stack, Architecture & Integrations
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
            Production-tested tools and architectural patterns applied across published consumer marketplaces and enterprise systems.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {skillGroups.map((group, idx) => {
            const Icon = groupIcons[group.id] || Smartphone;
            const colSpan =
              group.id === "architecture-backend"
                ? "lg:col-span-12"
                : group.id === "cross-platform"
                  ? "lg:col-span-6"
                  : "lg:col-span-3";

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`flex flex-col rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-card-light dark:border-white/[0.08] dark:bg-zinc-900/60 dark:shadow-none ${colSpan}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-white/10 dark:bg-white/[0.05] dark:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11.5px] font-medium text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                    {group.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {group.subtitle}
                </p>

                <div
                  className={`mt-6 grid gap-3 ${
                    group.id === "architecture-backend"
                      ? "sm:grid-cols-2 lg:grid-cols-4"
                      : "grid-cols-1"
                  }`}
                >
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-3.5 transition-colors hover:border-zinc-300 dark:border-white/[0.06] dark:bg-white/[0.025] dark:hover:border-white/15"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {skill.name}
                        </span>
                        {skill.levelNote && (
                          <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-amber-700 dark:text-amber-300">
                            {skill.levelNote}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {skill.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Deployment & Workflow Strip */}
        <div className="mt-6 rounded-2xl border border-zinc-200/80 bg-white p-5 dark:border-white/[0.08] dark:bg-zinc-900/50">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
              <Wrench className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>Release Engineering, Stores & Daily Tooling</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {toolingItems.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
