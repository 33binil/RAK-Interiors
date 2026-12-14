"use client";

import React, { useState } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
} from "@/data/sitemap";

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>("all");

  const filteredProjects =
    activeFilter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <section className="section page-hero-section">
          <div className="container">
            <span className="label-md section-badge">PORTFOLIO // UAE</span>
            <h1 className="headline-lg">Selected Living &amp; Commercial Works</h1>
            <p className="hero-description" style={{ marginTop: "16px" }}>
              Explore completed residences, villas, apartments, penthouses,
              townhouses, and commercial commissions across the Emirates.
            </p>
          </div>
        </section>

        <section className="section portfolio-section" style={{ paddingTop: "32px" }}>
          <div className="container">
            <div className="portfolio-filter-bar" style={{ marginBottom: "40px" }}>
              {PORTFOLIO_FILTERS.map((filter) => (
                <button
                  key={filter.key}
                  className={`filter-chip ${
                    activeFilter === filter.key ? "active" : ""
                  }`}
                  onClick={() => setActiveFilter(filter.key)}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="portfolio-showcase">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className={`project-card ${project.large ? "card-large" : ""}`}
                >
                  <div className="project-media-wrap">
                    <img
                      src={project.imageUrl}
                      alt={project.name}
                      className="project-img"
                      loading="lazy"
                    />
                    <div className="project-overlay">
                      <span className="chip">{project.categoryLabel}</span>
                      <span className="project-year">{project.year}</span>
                    </div>
                  </div>
                  <div className="project-meta">
                    <div className="project-header">
                      <h2 className="project-name">{project.name}</h2>
                      <span className="project-location">{project.location}</span>
                    </div>
                    <p className="project-desc">{project.description}</p>
                    <Link href="/contact#quote" className="project-link">
                      INQUIRE SIMILAR SCOPE <span>→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
