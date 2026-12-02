"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { projects, type ProjectItem } from "@/data/portfolio";
import { AppIconBadge } from "@/components/ui/AppIconBadge";
import { CompanyLogoBadge } from "@/components/ui/CompanyLogoBadge";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { StoreLinks } from "@/components/ui/StoreBadges";

interface FeaturedProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedProjectsSection({ onSelectProject }: FeaturedProjectsSectionProps) {
  const jiran = projects.find((p) => p.id === "jiran")!;
  const islamy = projects.find((p) => p.id === "islamy")!;
  const movieApp = projects.find((p) => p.id === "movieapp")!;
  const shahm = projects.find((p) => p.id === "shahm-workshop-manager")!;
  const twoBe = projects.find((p) => p.id === "two-be")!;
  const ajyalona = projects.find((p) => p.id === "ajylona")!;

  const [jiranIdx, setJiranIdx] = useState(0);
  const [islamyIdx, setIslamyIdx] = useState(0);
  const [movieAppIdx, setMovieAppIdx] = useState(0);
  const [twoBeIdx, setTwoBeIdx] = useState(0);
  const [ajyalonaIdx, setAjyalonaIdx] = useState(0);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-zinc-200/70 bg-zinc-50/50 py-20 sm:py-28 dark:border-white/[0.06] dark:bg-white/[0.01]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Selected Work
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Featured Mobile Applications
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
            Real production interfaces, Clean Architecture engineering, and interactive mobile experiences. Click any project to inspect full technical details.
          </p>
        </div>

        {/* 1. Flagship Spotlight: JIRAN */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative mt-12 overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-white p-6 shadow-card-light sm:p-10 dark:border-white/10 dark:bg-zinc-900/75 dark:shadow-card-dark"
        >
          {/* Subtle Royal Violet Ambient Glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-violet-600/10 blur-[110px] dark:bg-violet-500/20" />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Details Column */}
            <div className="lg:col-span-7">
              {/* Flagship & Collaboration Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Flagship Project
                </span>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                  {jiran.platformLabel}
                </span>
              </div>

              {/* App Header */}
              <div className="mt-5 flex items-center gap-4">
                <AppIconBadge iconType={jiran.iconType} iconImage={jiran.iconImage} name={jiran.name} size="lg" />
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                    {jiran.name}{" "}
                    <span className="font-normal text-violet-600 dark:text-violet-400">
                      ({jiran.arabicName})
                    </span>
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    {jiran.tagline}
                  </p>
                </div>
              </div>

              {/* Tech Org Attribution Banner */}
              {jiran.collaboration && (
                <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-zinc-200/80 bg-zinc-50/90 px-3 py-2 text-xs dark:border-white/10 dark:bg-white/[0.03]">
                  <CompanyLogoBadge
                    src={jiran.collaboration.logo}
                    alt={jiran.collaboration.company}
                    logoBg={jiran.collaboration.logoBg}
                    size="sm"
                  />
                  <span className="text-zinc-600 dark:text-zinc-300">
                    Developed as{" "}
                    <strong className="font-semibold text-zinc-900 dark:text-white">
                      {jiran.collaboration.role}
                    </strong>{" "}
                    in collaboration with{" "}
                    <a
                      href={jiran.collaboration.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-violet-600 underline-offset-2 hover:underline dark:text-violet-400"
                    >
                      {jiran.collaboration.company}
                    </a>
                  </span>
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                {jiran.description}
              </p>

              {/* Feature Grid */}
              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {jiran.features.slice(0, 6).map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Tags */}
              <div className="mt-6 flex flex-wrap gap-1.5">
                {["Clean Architecture", ...jiran.technologies].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Store Links + Open Case Study Button */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-6 dark:border-white/10">
                <StoreLinks
                  appStore={jiran.links.appStore}
                  playStore={jiran.links.playStore}
                />
                <button
                  type="button"
                  onClick={() => onSelectProject(jiran)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 transition-colors hover:bg-violet-500/20 dark:text-violet-300"
                >
                  <span>Full Case Study & All Screens</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right Interactive Smartphone Showcase */}
            <div className="lg:col-span-5">
              <div className="flex flex-col items-center">
                <div className="relative flex w-full items-center justify-center py-2">
                  {/* Secondary Subtle Background Phone Preview */}
                  <div className="pointer-events-none absolute -right-2 top-8 hidden w-[200px] rotate-6 opacity-35 blur-[0.5px] sm:block">
                    <PhoneMockup
                      src={jiran.screenshots[(jiranIdx + 1) % jiran.screenshots.length].src}
                      alt=""
                    />
                  </div>

                  {/* Primary Active Phone */}
                  <div
                    onClick={() => onSelectProject(jiran)}
                    className="relative z-10 w-[250px] cursor-pointer transition-transform duration-300 hover:scale-[1.02] sm:w-[275px]"
                  >
                    <PhoneMockup
                      src={jiran.screenshots[jiranIdx].src}
                      alt={`${jiran.name} — ${jiran.screenshots[jiranIdx].label}`}
                      priority
                    />
                  </div>
                </div>

                {/* Screen Controls & Label */}
                <div className="mt-5 flex w-full max-w-xs items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]">
                  <button
                    type="button"
                    aria-label="Previous Jiran screenshot"
                    onClick={() =>
                      setJiranIdx((prev) => (prev - 1 + jiran.screenshots.length) % jiran.screenshots.length)
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-zinc-200/70 dark:hover:bg-white/10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="min-w-0 text-center">
                    <p className="truncate text-xs font-semibold text-zinc-900 dark:text-white">
                      {jiran.screenshots[jiranIdx].label}
                    </p>
                    <p className="font-mono text-[10.5px] text-zinc-500 dark:text-zinc-400">
                      Screen {jiranIdx + 1} of {jiran.screenshots.length}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Next Jiran screenshot"
                    onClick={() => setJiranIdx((prev) => (prev + 1) % jiran.screenshots.length)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-zinc-200/70 dark:hover:bg-white/10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.article>

        {/* 2. Secondary Featured Showcase: ISLAMY */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative mt-10 overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-white p-6 shadow-card-light sm:p-10 dark:border-white/10 dark:bg-zinc-900/75 dark:shadow-card-dark"
        >
          <div className="pointer-events-none absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-emerald-600/10 blur-[110px] dark:bg-emerald-500/15" />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Phone Gallery on Desktop */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="flex flex-col items-center">
                <div
                  onClick={() => onSelectProject(islamy)}
                  className="w-[245px] cursor-pointer transition-transform duration-300 hover:scale-[1.02] sm:w-[265px]"
                >
                  <PhoneMockup
                    src={islamy.screenshots[islamyIdx].src}
                    alt={`${islamy.name} — ${islamy.screenshots[islamyIdx].label}`}
                  />
                </div>

                <div className="mt-5 flex w-full max-w-xs items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]">
                  <button
                    type="button"
                    aria-label="Previous Islamy screenshot"
                    onClick={() =>
                      setIslamyIdx((prev) => (prev - 1 + islamy.screenshots.length) % islamy.screenshots.length)
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-zinc-200/70 dark:hover:bg-white/10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="min-w-0 text-center">
                    <p className="truncate text-xs font-semibold text-zinc-900 dark:text-white">
                      {islamy.screenshots[islamyIdx].label}
                    </p>
                    <p className="font-mono text-[10.5px] text-zinc-500 dark:text-zinc-400">
                      Screen {islamyIdx + 1} of {islamy.screenshots.length}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Next Islamy screenshot"
                    onClick={() => setIslamyIdx((prev) => (prev + 1) % islamy.screenshots.length)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-zinc-200/70 dark:hover:bg-white/10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  Featured Architecture Showcase
                </span>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                  10 Interactive Screens · Light & Dark UI
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <AppIconBadge iconType={islamy.iconType} iconImage={islamy.iconImage} name={islamy.name} size="lg" />
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                    {islamy.name}{" "}
                    <span className="font-normal text-emerald-700 dark:text-emerald-400">
                      ({islamy.arabicName})
                    </span>
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    {islamy.tagline}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                {islamy.description}
              </p>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {islamy.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {islamy.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-6 dark:border-white/10">
                <StoreLinks driveDemo={islamy.links.driveDemo} />
                <button
                  type="button"
                  onClick={() => onSelectProject(islamy)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  <span>Inspect All 10 Screens & Architecture</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.article>

        {/* 3. Native iOS Showcase: MOVIEAPP */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative mt-10 overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-white p-6 shadow-card-light sm:p-10 dark:border-white/10 dark:bg-zinc-900/75 dark:shadow-card-dark"
        >
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-violet-600/10 blur-[110px] dark:bg-violet-500/15" />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div
                onClick={() => onSelectProject(movieApp)}
                className="mx-auto w-[245px] cursor-pointer transition-transform duration-300 hover:scale-[1.02] sm:w-[265px]"
              >
                <PhoneMockup
                  src={movieApp.screenshots[movieAppIdx].src}
                  alt={`${movieApp.name} — ${movieApp.screenshots[movieAppIdx].label}`}
                />
              </div>
              <div className="mx-auto mt-5 flex w-full max-w-xs items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]">
                <button
                  type="button"
                  aria-label="Previous MovieApp screenshot"
                  onClick={() => setMovieAppIdx((prev) => (prev - 1 + movieApp.screenshots.length) % movieApp.screenshots.length)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-zinc-200/70 dark:hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="min-w-0 text-center">
                  <p className="truncate text-xs font-semibold text-zinc-900 dark:text-white">{movieApp.screenshots[movieAppIdx].label}</p>
                  <p className="font-mono text-[10.5px] text-zinc-500 dark:text-zinc-400">Screen {movieAppIdx + 1} of {movieApp.screenshots.length}</p>
                </div>
                <button
                  type="button"
                  aria-label="Next MovieApp screenshot"
                  onClick={() => setMovieAppIdx((prev) => (prev + 1) % movieApp.screenshots.length)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-zinc-200/70 dark:hover:bg-white/10"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">Native iOS Project</span>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">{movieApp.platformLabel}</span>
              </div>
              <div className="mt-5 flex items-center gap-4">
                <AppIconBadge iconType={movieApp.iconType} iconImage={movieApp.iconImage} name={movieApp.name} size="lg" />
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">{movieApp.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">{movieApp.tagline}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">{movieApp.description}</p>
              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {movieApp.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {movieApp.technologies.map((technology) => (
                  <span key={technology} className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">{technology}</span>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-6 dark:border-white/10">
                <StoreLinks github={movieApp.links.github} />
                <button
                  type="button"
                  onClick={() => onSelectProject(movieApp)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 transition-colors hover:bg-violet-500/20 dark:text-violet-300"
                >
                  <span>Full Case Study & All Screens</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.article>

        {/* 4. Workshop Operations Showcase: SHAHM */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative mt-10 overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-white p-6 shadow-card-light sm:p-10 dark:border-white/10 dark:bg-zinc-900/75 dark:shadow-card-dark"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-700 dark:text-sky-300">Workshop Management</span>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">{shahm.platformLabel}</span>
              </div>
              <div className="mt-5 flex items-center gap-4">
                <AppIconBadge iconType={shahm.iconType} iconImage={shahm.iconImage} name={shahm.name} size="lg" />
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">{shahm.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">{shahm.tagline}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">{shahm.description}</p>
              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {shahm.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {shahm.technologies.map((technology) => (
                  <span key={technology} className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">{technology}</span>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-6 dark:border-white/10">
                <StoreLinks github={shahm.links.github} />
                <button
                  type="button"
                  onClick={() => onSelectProject(shahm)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-500/20 dark:text-sky-300"
                >
                  <span>Full Case Study & All Screens</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div
              onClick={() => onSelectProject(shahm)}
              className="mx-auto w-[245px] cursor-pointer transition-transform duration-300 hover:scale-[1.02] sm:w-[265px] lg:col-span-5"
            >
              <PhoneMockup src={shahm.screenshots[1].src} alt={`${shahm.name} — ${shahm.screenshots[1].label}`} />
            </div>
          </div>
        </motion.article>

        {/* 5. Arabic RTL E-Commerce Showcase: TWO BE */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative mt-10 overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-white p-6 shadow-card-light sm:p-10 dark:border-white/10 dark:bg-zinc-900/75 dark:shadow-card-dark"
        >
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#193A66]/15 blur-[110px] dark:bg-[#193A66]/30" />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Phone Gallery on Desktop */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="flex flex-col items-center">
                <div
                  onClick={() => onSelectProject(twoBe)}
                  className="w-[245px] cursor-pointer transition-transform duration-300 hover:scale-[1.02] sm:w-[265px]"
                >
                  <PhoneMockup
                    src={twoBe.screenshots[twoBeIdx].src}
                    alt={`${twoBe.name} — ${twoBe.screenshots[twoBeIdx].label}`}
                  />
                </div>

                <div className="mt-5 flex w-full max-w-xs items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]">
                  <button
                    type="button"
                    aria-label="Previous Two Be screenshot"
                    onClick={() =>
                      setTwoBeIdx((prev) => (prev - 1 + twoBe.screenshots.length) % twoBe.screenshots.length)
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-zinc-200/70 dark:hover:bg-white/10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="min-w-0 text-center">
                    <p className="truncate text-xs font-semibold text-zinc-900 dark:text-white">
                      {twoBe.screenshots[twoBeIdx].label}
                    </p>
                    <p className="font-mono text-[10.5px] text-zinc-500 dark:text-zinc-400">
                      Screen {twoBeIdx + 1} of {twoBe.screenshots.length}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Next Two Be screenshot"
                    onClick={() => setTwoBeIdx((prev) => (prev + 1) % twoBe.screenshots.length)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-zinc-200/70 dark:hover:bg-white/10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Details Column */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#193A66]/30 bg-[#193A66]/10 px-3 py-1 text-xs font-semibold text-[#193A66] dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-300">
                  E-Commerce & FinTech Checkout
                </span>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                  {twoBe.platformLabel}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <AppIconBadge
                  iconType={twoBe.iconType}
                  iconImage={twoBe.iconImage}
                  name={twoBe.name}
                  size="lg"
                />
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                    {twoBe.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    {twoBe.tagline}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                {twoBe.description}
              </p>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {twoBe.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#193A66] dark:text-blue-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {twoBe.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-6 dark:border-white/10">
                <StoreLinks github={twoBe.links.github} />
                <button
                  type="button"
                  onClick={() => onSelectProject(twoBe)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#193A66]/30 bg-[#193A66]/10 px-4 py-2 text-xs font-semibold text-[#193A66] transition-colors hover:bg-[#193A66]/20 dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/20"
                >
                  <span>Full Case Study & All Screens</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.article>

        {/* 6. Live Festival & Youth Media Showcase: AJYALONA */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative mt-10 overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-white p-6 shadow-card-light sm:p-10 dark:border-white/10 dark:bg-zinc-900/75 dark:shadow-card-dark"
        >
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-rose-600/10 blur-[110px] dark:bg-rose-500/15" />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Details Column */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
                  Events, Tickets & Youth Media
                </span>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                  {ajyalona.platformLabel}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <AppIconBadge
                  iconType={ajyalona.iconType}
                  iconImage={ajyalona.iconImage}
                  name={ajyalona.name}
                  size="lg"
                />
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                    {ajyalona.name}{" "}
                    <span className="font-normal text-rose-600 dark:text-rose-400">
                      ({ajyalona.arabicName})
                    </span>
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    {ajyalona.tagline}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                {ajyalona.description}
              </p>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {ajyalona.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {ajyalona.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-6 dark:border-white/10">
                <StoreLinks github={ajyalona.links.github} />
                <button
                  type="button"
                  onClick={() => onSelectProject(ajyalona)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-500/20 dark:text-rose-300"
                >
                  <span>Full Case Study & All Screens</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right Interactive Phone Gallery */}
            <div className="lg:col-span-5">
              <div className="flex flex-col items-center">
                <div
                  onClick={() => onSelectProject(ajyalona)}
                  className="w-[245px] cursor-pointer transition-transform duration-300 hover:scale-[1.02] sm:w-[265px]"
                >
                  <PhoneMockup
                    src={ajyalona.screenshots[ajyalonaIdx].src}
                    alt={`${ajyalona.name} — ${ajyalona.screenshots[ajyalonaIdx].label}`}
                  />
                </div>

                <div className="mt-5 flex w-full max-w-xs items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]">
                  <button
                    type="button"
                    aria-label="Previous Ajyalona screenshot"
                    onClick={() =>
                      setAjyalonaIdx(
                        (prev) => (prev - 1 + ajyalona.screenshots.length) % ajyalona.screenshots.length
                      )
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-zinc-200/70 dark:hover:bg-white/10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="min-w-0 text-center">
                    <p className="truncate text-xs font-semibold text-zinc-900 dark:text-white">
                      {ajyalona.screenshots[ajyalonaIdx].label}
                    </p>
                    <p className="font-mono text-[10.5px] text-zinc-500 dark:text-zinc-400">
                      Screen {ajyalonaIdx + 1} of {ajyalona.screenshots.length}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Next Ajyalona screenshot"
                    onClick={() => setAjyalonaIdx((prev) => (prev + 1) % ajyalona.screenshots.length)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-zinc-200/70 dark:hover:bg-white/10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
