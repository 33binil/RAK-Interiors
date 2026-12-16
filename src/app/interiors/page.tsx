import React from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProjectBriefWizard from "@/components/ProjectBriefWizard";
import InteriorsExperience from "@/components/interiors/InteriorsExperience";
import "../about/about.css";
import "./interiors.css";

export const metadata: Metadata = {
  title: "Residential & Commercial Interiors | RAK Interiors UAE",
  description:
    "Residential and commercial interior design across the UAE: villas, apartments and penthouses, offices, retail, restaurants and hotels.",
};

export default function InteriorsPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <InteriorsExperience />
        <div className="ab-brief-light">
          <ProjectBriefWizard />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
