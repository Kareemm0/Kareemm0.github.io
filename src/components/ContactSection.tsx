"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderOrg, setSenderOrg] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const handleDirectMailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Mobile Engineering Inquiry${senderOrg ? ` — ${senderOrg}` : ""}${
        senderName ? ` (${senderName})` : ""
      }`
    );
    const body = encodeURIComponent(
      `Hi Kareem,\n\n${message || "I would love to connect regarding a mobile engineering opportunity."}\n\nBest regards,\n${senderName}${senderOrg ? `\n${senderOrg}` : ""}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-zinc-200/70 bg-zinc-50/60 py-20 sm:py-28 dark:border-white/[0.06] dark:bg-white/[0.015]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Contact Cards & CV */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Get In Touch
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              Let&apos;s build reliable mobile software together
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Whether you&apos;re a recruiter, engineering manager, or product founder looking for a Mobile Application Developer experienced in Flutter, Kotlin/Jetpack Compose, and Clean Architecture—feel free to reach out directly.
            </p>

            {/* Contact Links Stack */}
            <div className="mt-8 space-y-3">
              {/* Email Card with Copy */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-zinc-900/70">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex min-w-0 items-center gap-3.5 text-left"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Email
                    </span>
                    <span className="block truncate text-sm font-semibold text-zinc-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400">
                      {personalInfo.email}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-zinc-900/70">
                <span className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Phone
                    </span>
                    <span className="mt-1 flex flex-col items-start gap-1">
                      <a href={personalInfo.phoneHref} className="font-mono text-sm font-semibold text-zinc-900 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400">
                        {personalInfo.phone}
                      </a>
                      <a href={personalInfo.alternatePhoneHref} className="font-mono text-sm font-semibold text-zinc-900 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400">
                        {personalInfo.alternatePhone}
                      </a>
                    </span>
                  </span>
                </span>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {personalInfo.location}
                </span>
              </div>

              {/* LinkedIn & GitHub Row */}
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-sm transition-colors hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-900/70 dark:hover:border-white/20"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm font-semibold text-zinc-900 dark:text-white">
                      LinkedIn
                    </span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-sm transition-colors hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-900/70 dark:hover:border-white/20"
                >
                  <span className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-zinc-900 dark:text-white" />
                    <span className="text-sm font-semibold text-zinc-900 dark:text-white">
                      GitHub
                    </span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
                </a>
              </div>
            </div>

            {/* Prominent Download CV Button */}
            <div className="mt-6">
              <a
                href={personalInfo.cvDownloadPath}
                download="Kareem_Mohamed_Mobile_Developer_CV.pdf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 sm:w-auto dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Download className="h-4 w-4" />
                <span>Download Full CV (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Quick Message Composer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleDirectMailSubmit}
              className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-card-light sm:p-8 dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-none"
            >
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                Send a Direct Message
              </h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Opens your email client pre-addressed to {personalInfo.email}.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Ahmed Hassan"
                    className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-blue-600 focus:bg-white dark:border-white/10 dark:bg-zinc-950/70 dark:text-white dark:focus:border-blue-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Company / Project (Optional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    placeholder="Engineering Team / Startup Name"
                    className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-blue-600 focus:bg-white dark:border-white/10 dark:bg-zinc-950/70 dark:text-white dark:focus:border-blue-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, team, or mobile application you're building..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-zinc-300 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-blue-600 focus:bg-white dark:border-white/10 dark:bg-zinc-950/70 dark:text-white dark:focus:border-blue-400"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email to Kareem</span>
                </button>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>Based in Cairo, Egypt · Available for Onsite, Hybrid, and Remote GCC/Global teams</span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
