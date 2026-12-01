"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { AppIconBadge } from "@/components/ui/AppIconBadge";
import { CompanyLogoBadge } from "@/components/ui/CompanyLogoBadge";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { StoreLinks } from "@/components/ui/StoreBadges";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [screenIndex, setScreenIndex] = useState(0);

  useEffect(() => {
    setScreenIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (project.screenshots.length > 1) {
        if (e.key === "ArrowRight") {
          setScreenIndex((prev) => (prev + 1) % project.screenshots.length);
        } else if (e.key === "ArrowLeft") {
          setScreenIndex(
            (prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length
          );
        }
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          {/* Dialog Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-white/15 dark:bg-zinc-950"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sticky right-0 top-0 float-right flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="flex flex-wrap items-start gap-4 pr-12">
              <AppIconBadge
                iconType={project.iconType}
                iconImage={project.iconImage}
                name={project.name}
                size="lg"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {project.category}
                  </span>
                  <span className="text-zinc-300 dark:text-zinc-700">•</span>
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {project.platformLabel}
                  </span>
                </div>
                <h2
                  id="modal-project-title"
                  className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
                >
                  {project.name}{" "}
                  {project.arabicName && (
                    <span className="font-normal text-zinc-500 dark:text-zinc-400">
                      ({project.arabicName})
                    </span>
                  )}
                </h2>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{project.tagline}</p>
              </div>
            </div>

            {/* Collaboration Attribution if applicable */}
            {project.collaboration && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-zinc-50 p-3.5 text-xs dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex items-center gap-3">
                  <CompanyLogoBadge
                    src={project.collaboration.logo}
                    alt={project.collaboration.company}
                    logoBg={project.collaboration.logoBg}
                    size="sm"
                  />
                  <span className="text-zinc-700 dark:text-zinc-300">
                    Engineered as{" "}
                    <strong className="font-semibold text-zinc-950 dark:text-white">
                      {project.collaboration.role}
                    </strong>{" "}
                    with{" "}
                    <a
                      href={project.collaboration.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      {project.collaboration.company}
                    </a>
                    .
                  </span>
                </div>
                {project.collaboration.isClientProduct && (
                  <span className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11.5px] text-zinc-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400">
                    Company / Client Product
                  </span>
                )}
              </div>
            )}

            {/* Main Grid */}
            <div className="mt-7 grid gap-8 lg:grid-cols-12">
              {/* Screenshot Carousel OR Architecture Diagram */}
              {project.screenshots.length > 0 ? (
                <div className="rounded-3xl border border-zinc-200/80 bg-zinc-50 p-6 lg:col-span-5 dark:border-white/10 dark:bg-zinc-900/60">
                  <div className="mx-auto w-[230px] sm:w-[250px]">
                    <PhoneMockup
                      src={project.screenshots[screenIndex].src}
                      alt={`${project.name} — ${project.screenshots[screenIndex].label}`}
                    />
                  </div>

                  {project.screenshots.length > 1 && (
                    <>
                      <div className="mt-5 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setScreenIndex(
                              (prev) =>
                                (prev - 1 + project.screenshots.length) % project.screenshots.length
                            )
                          }
                          aria-label="Previous screenshot"
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-950 dark:hover:bg-zinc-800"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <div className="text-center">
                          <p className="text-xs font-semibold text-zinc-900 dark:text-white">
                            {project.screenshots[screenIndex].label}
                          </p>
                          <p className="font-mono text-[11.5px] text-zinc-500">
                            {screenIndex + 1} / {project.screenshots.length}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setScreenIndex((prev) => (prev + 1) % project.screenshots.length)
                          }
                          aria-label="Next screenshot"
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-950 dark:hover:bg-zinc-800"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Quick Screen Dots */}
                      <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                        {project.screenshots.map((shot, idx) => (
                          <button
                            key={shot.src}
                            type="button"
                            aria-label={`Select screen ${idx + 1}: ${shot.label}`}
                            onClick={() => setScreenIndex(idx)}
                            className={`h-1.5 rounded-full transition-all ${
                              idx === screenIndex
                                ? "w-5 bg-blue-600 dark:bg-blue-400"
                                : "w-1.5 bg-zinc-300 dark:bg-zinc-700"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-zinc-50 p-6 lg:col-span-5 dark:border-white/10 dark:bg-zinc-900/60">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Architectural Blueprint</span>
                    </div>
                    <p className="mt-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      Structured with strict separation of concerns for testable state transitions and reliable API/gateway communication:
                    </p>
                    <div className="mt-4 space-y-2.5">
                      {[
                        {
                          layer: "Presentation Layer",
                          desc: project.technologies.includes("Jetpack Compose")
                            ? "Jetpack Compose declarative UI & unidirectional ViewModel state"
                            : "Flutter responsive widgets & BLoC / Cubit immutable states",
                        },
                        {
                          layer: "Domain Layer",
                          desc: "Business entities, use-cases, and abstract repository interfaces",
                        },
                        {
                          layer: "Data & Integration Layer",
                          desc: "Typed DTO mappers, REST / Firebase / Payment SDK implementations",
                        },
                      ].map((item) => (
                        <div
                          key={item.layer}
                          className="rounded-xl border border-zinc-200/80 bg-white p-3 dark:border-white/[0.08] dark:bg-zinc-950/70"
                        >
                          <p className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                            {item.layer}
                          </p>
                          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-2 rounded-xl border border-zinc-200/70 bg-white/80 p-3 text-[11.5px] text-zinc-500 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-zinc-400">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
                    <span>Verified production/capstone architecture from CV</span>
                  </div>
                </div>
              )}

              {/* Right Details Column */}
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Overview
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {project.description}
                  </p>
                </div>

                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <UserCheck className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                    My Role & Technical Contributions
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                    {project.roleSummary}
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {project.contributions.map((contrib, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                        <span>{contrib}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Core Product Features
                  </h3>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {project.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Technologies & Architecture
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {[...project.architecture, ...project.technologies].map((item, i) => (
                      <span
                        key={`${item}-${i}`}
                        className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Official Store & Demo Links */}
                <div className="border-t border-zinc-200/80 pt-5 dark:border-white/10">
                  <StoreLinks
                    appStore={project.links.appStore}
                    playStore={project.links.playStore}
                    github={project.links.github}
                    driveDemo={project.links.driveDemo}
                    website={project.links.website}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
