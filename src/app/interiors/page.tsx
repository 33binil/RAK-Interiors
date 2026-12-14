import React from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { INTERIORS_CATEGORIES } from "@/data/sitemap";

export default function InteriorsPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <section className="section page-hero-section">
          <div className="container">
            <span className="label-md section-badge">INTERIORS // UAE</span>
            <h1 className="headline-lg">Residential &amp; Commercial Interiors</h1>
            <p className="hero-description" style={{ marginTop: "16px" }}>
              Explore our specialized architectural interior divisions tailored
              for private homes, luxury estates, hospitality venues, and
              corporate headquarters across the UAE.
            </p>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="services-grid">
              {INTERIORS_CATEGORIES.map((category) => (
                <div key={category.title} className="service-box">
                  <span className="service-number">
                    {category.title.startsWith("Residential") ? "01" : "02"}
                  </span>
                  <h2 className="service-name">{category.title}</h2>
                  <p className="service-desc">{category.description}</p>
                  <ul className="service-points">
                    {category.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`${category.href}#${item.slug}`}
                          style={{ color: "inherit", textDecoration: "none" }}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginTop: "24px" }}>
                    <Link href={category.href} className="btn btn-tertiary">
                      EXPLORE {category.title.toUpperCase()}{" "}
                      <span className="arrow-icon">→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
