"use client";

import React, { useState } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { TechOrgSection } from "@/components/TechOrgSection";
import { OtherProjectsSection } from "@/components/OtherProjectsSection";
import { InsightsSection } from "@/components/InsightsSection";
import { EducationSection } from "@/components/EducationSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ProjectModal } from "@/components/ProjectModal";

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection onSelectProject={setSelectedProject} />
        <FeaturedProjectsSection onSelectProject={setSelectedProject} />
        <TechOrgSection onSelectProject={setSelectedProject} />
        <OtherProjectsSection onSelectProject={setSelectedProject} />
        <InsightsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
