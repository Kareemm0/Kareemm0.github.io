"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(113,113,122,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(113,113,122,0.07)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_55%,transparent_100%)]" />
        <div className="absolute left-1/2 top-0 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-blue-500/[0.08] blur-[120px] dark:bg-blue-500/[0.12]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Location & Availability Pill */}
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-zinc-200/90 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Available for Mobile Engineering Opportunities</span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3 w-3" />
                {personalInfo.location}
              </span>
            </div>

            {/* Name & Title */}
            <h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl dark:text-white">
              {personalInfo.name}
            </h1>

            <p className="mt-3 text-xl font-semibold tracking-tight text-zinc-800 sm:text-2xl dark:text-zinc-200">
              {personalInfo.title}
            </p>

            {/* Specializations Line */}
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs font-medium sm:text-sm">
              <span className="rounded-md border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 text-blue-700 dark:text-blue-300">
                Flutter & Dart
              </span>
              <span className="text-zinc-400 dark:text-zinc-600">|</span>
              <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-emerald-700 dark:text-emerald-300">
                Native Android (Kotlin & Compose)
              </span>
              <span className="text-zinc-400 dark:text-zinc-600">|</span>
              <span className="rounded-md border border-zinc-300/80 bg-zinc-100 px-2.5 py-1 text-zinc-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300">
                iOS (Swift & SwiftUI)
              </span>
            </div>

            {/* Compelling Introduction */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              {personalInfo.heroIntro}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={personalInfo.cvDownloadPath}
                download="Kareem_Mohamed_Mobile_Developer_CV.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300/90 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 shadow-sm transition-all hover:bg-zinc-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.09]"
              >
                <Download className="h-4 w-4" />
                <span>Download My CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Social & Verified Facts Row */}
            <div className="mt-9 flex flex-wrap items-center gap-6 border-t border-zinc-200/80 pt-6 dark:border-white/[0.08]">
              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email Kareem Mohamed"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  3 Years Production Experience
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  Google Play & App Store Published
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Executive Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              {/* Soft outer halo */}
              <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-blue-500/15 via-violet-500/10 to-transparent blur-2xl dark:from-blue-500/20 dark:via-indigo-500/15" />

              <div className="overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-3 shadow-card-light dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-card-dark">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-zinc-900">
                  <Image
                    src={personalInfo.profilePortrait}
                    alt={`${personalInfo.name} — ${personalInfo.title}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 384px, 440px"
                    className="object-cover object-top"
                  />
                  {/* Subtle bottom gradient for caption */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
                    <div>
                      <p className="text-sm font-semibold tracking-tight">{personalInfo.name}</p>
                      <p className="text-xs text-zinc-300">Clean Architecture · BLoC/Cubit · Compose</p>
                    </div>
                    <span className="rounded-full border border-white/20 bg-black/50 px-2.5 py-1 font-mono text-[11.5px] backdrop-blur-md">
                      EG & GCC
                    </span>
                  </div>
                </div>

                {/* Architectural Footer Bar Inside Portrait Card */}
                <div className="mt-3 grid grid-cols-3 divide-x divide-zinc-200/80 rounded-xl bg-zinc-50 py-2.5 text-center dark:divide-white/[0.08] dark:bg-white/[0.03]">
                  <div className="px-2">
                    <p className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">Flutter</p>
                    <p className="text-[11.5px] text-zinc-500 dark:text-zinc-400">Primary Stack</p>
                  </div>
                  <div className="px-2">
                    <p className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">Kotlin</p>
                    <p className="text-[11.5px] text-zinc-500 dark:text-zinc-400">Compose UI</p>
                  </div>
                  <div className="px-2">
                    <p className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">SwiftUI</p>
                    <p className="text-[11.5px] text-zinc-500 dark:text-zinc-400">Growing iOS</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
