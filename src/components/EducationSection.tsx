"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function EducationSection() {
  const { education } = personalInfo;

  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-zinc-200/70 py-16 sm:py-24 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Academic Foundation
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            Education
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
          className="mt-8 rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-card-light sm:p-8 dark:border-white/[0.08] dark:bg-zinc-900/55 dark:shadow-none"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-950 sm:text-xl dark:text-white">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {education.institution} — {education.department}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 sm:flex-col sm:items-end sm:gap-1.5 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-1 font-mono font-medium text-zinc-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200">
                <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                {education.duration}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {education.location}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
