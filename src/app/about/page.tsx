import React from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProjectBriefWizard from "@/components/ProjectBriefWizard";
import AboutExperience from "@/components/about/AboutExperience";
import "./about.css";

export const metadata: Metadata = {
  title: "About RAK Interiors | Interior Design, Craft & Manufacturing",
  description:
    "Discover RAK Interiors' story, design expertise, multidisciplinary team, in-house manufacturing, and why discerning UAE clients partner with us.",
};

export default function AboutPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <AboutExperience />
        <div className="ab-brief-light">
          <ProjectBriefWizard />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
