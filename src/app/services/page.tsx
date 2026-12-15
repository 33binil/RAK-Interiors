import React from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProjectBriefWizard from "@/components/ProjectBriefWizard";
import ServicesExperience from "@/components/services/ServicesExperience";
import "../about/about.css";
import "./services.css";

export const metadata: Metadata = {
  title: "Services | Interior Design, Fit-Out & Turnkey Interiors | RAK Interiors",
  description:
    "Interior design, space planning, 3D visualisation, fit-out, renovation, lighting, material selection and turnkey interior solutions across the UAE — delivered by one accountable team.",
};

export default function ServicesPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <ServicesExperience />
        <div className="ab-brief-light">
          <ProjectBriefWizard />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
