import React from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProjectBriefWizard from "@/components/ProjectBriefWizard";
import InteriorCategoryExperience from "@/components/interiors/InteriorCategoryExperience";
import {
  COMMERCIAL_SKETCH_SLUGS,
  CommercialHeroSketch,
  CommercialTypeSketch,
} from "@/components/interiors/CommercialSketches";
import "../../about/about.css";
import "../interiors.css";

export const metadata: Metadata = {
  title: "Commercial Interiors | Offices, Retail & Hospitality | RAK Interiors",
  description:
    "Commercial interior design across the UAE: offices, retail, restaurants, hotels, salons and corporate headquarters, designed and delivered by RAK Interiors.",
};

/*
  No commercial project photography yet, so each type shows a line sketch.
  To switch a type to a photo, add it to typeImages with the same slug.
*/
const typeSketches = Object.fromEntries(
  COMMERCIAL_SKETCH_SLUGS.map((slug) => [slug, <CommercialTypeSketch key={slug} slug={slug} />])
);

export default function CommercialInteriorsPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <InteriorCategoryExperience
          categoryIndex={1}
          hero={{
            eyebrow: "Commercial",
            words: ["Spaces", "that", "work", "as", "hard", "as", "you", "do."],
            sketch: <CommercialHeroSketch />,
          }}
          typesHeading={["Six kinds", "of workplace."]}
          typeSketches={typeSketches}
          statement="We start with the business, not the floor plan: who arrives, what they need to see, how the team works. The design follows."
          statementGoldFrom={20}
          wide={{
            caption: "Designed, made in our own workshop and installed by one team.",
          }}
        />
        <div className="ab-brief-light">
          <ProjectBriefWizard />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
