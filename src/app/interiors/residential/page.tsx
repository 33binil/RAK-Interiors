import React from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { INTERIORS_CATEGORIES } from "@/data/sitemap";

export default function ResidentialInteriorsPage() {
  const category = INTERIORS_CATEGORIES[0];

  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <section className="section page-hero-section">
          <div className="container">
            <span className="label-md section-badge">INTERIORS // RESIDENTIAL</span>
            <h1 className="headline-lg">{category.title}</h1>
            <p className="hero-description" style={{ marginTop: "16px" }}>
              {category.description}
            </p>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="services-grid">
              {category.items.map((item, idx) => (
                <div key={item.slug} id={item.slug} className="service-box">
                  <div className="service-number">0{idx + 1}</div>
                  <h2 className="service-name">{item.label}</h2>
                  <p className="service-desc">{item.description}</p>
                  <Link href="/contact#quote" className="btn btn-tertiary">
                    REQUEST A QUOTE <span className="arrow-icon">→</span>
                  </Link>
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
