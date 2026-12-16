import React from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProjectBriefWizard from "@/components/ProjectBriefWizard";
import InteriorCategoryExperience from "@/components/interiors/InteriorCategoryExperience";
import "../../about/about.css";
import "../interiors.css";

const P = "/images/portfolio";

export const metadata: Metadata = {
  title: "Residential Interiors | Villas, Apartments & Penthouses | RAK Interiors",
  description:
    "Residential interior design across the UAE: villas, apartments, penthouses, townhouses and full homes, designed and delivered by RAK Interiors.",
};

export default function ResidentialInteriorsPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <InteriorCategoryExperience
          categoryIndex={0}
          hero={{
            src: `${P}/Anooja_anoop/NOV_6604.webp`,
            alt: "Bright living room with built-in shelving by RAK Interiors",
            eyebrow: "Residential",
            words: ["Homes", "designed", "around", "the", "way", "you", "live."],
          }}
          typesHeading={["Five kinds", "of home."]}
          typeImages={{
            "villa-interiors": {
              src: `${P}/AJITH_BHASI/Artboard 10.webp`,
              alt: "Villa dining room with sculpted pendant lights",
            },
            "apartment-interiors": {
              src: `${P}/Anooja_anoop/NOV_6653.webp`,
              alt: "Apartment living room with a corner sofa and media wall",
            },
            "penthouse-interiors": {
              src: `${P}/Neethu/NOV_8868.webp`,
              alt: "Open living space with layered ceiling lighting",
            },
            "townhouse-interiors": {
              src: `${P}/Mishak_Ponraj/NOV_1982.webp`,
              alt: "Townhouse dining area with a carved screen and staircase",
            },
            "full-home-interiors": {
              src: `${P}/AGI_AGUSTINE/NOV_0409.webp`,
              alt: "Fitted kitchen with lit open shelving",
            },
          }}
          statement="We start with the people, not the room: how you live, who you host, what you keep. The design follows."
          statementGoldFrom={17}
          wide={{
            src: `${P}/AJITH_BHASI/Artboard 14.webp`,
            alt: "Spacious family living room by RAK Interiors",
            caption: "From the first sketch to the day you move in, one team.",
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
