import React from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProjectBriefWizard from "@/components/ProjectBriefWizard";
import PortfolioExperience from "@/components/portfolio/PortfolioExperience";
import { PORTFOLIO } from "@/data/portfolio";
import "../about/about.css";
import "./portfolio.css";

export const metadata: Metadata = {
  title: "Portfolio | Interior Design Projects | RAK Interiors",
  description:
    "Completed residential and commercial interiors by RAK Interiors — designed, manufactured and installed by one accountable team.",
};

export default function PortfolioPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <PortfolioExperience projects={PORTFOLIO} />
        <div className="ab-brief-light">
          <ProjectBriefWizard />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
