import React from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ABOUT_RAK_SECTIONS } from "@/data/sitemap";

export default function AboutPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <section className="section page-hero-section">
          <div className="container">
            <span className="label-md section-badge">ABOUT RAK // UAE</span>
            <h1 className="headline-lg">Architecture, Craft &amp; Manufacturing</h1>
            <p className="hero-description" style={{ marginTop: "16px" }}>
              Discover our story, design expertise, multidisciplinary team,
              in-house manufacturing, and why discerning UAE clients partner with
              RAK Interiors.
            </p>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="services-grid">
              {ABOUT_RAK_SECTIONS.map((item, index) => (
                <div key={item.slug} id={item.slug} className="service-box">
                  <div className="service-number">0{index + 1}</div>
                  <span className="label-md section-badge">{item.subtitle}</span>
                  <h2 className="service-name">{item.title}</h2>
                  <p className="service-desc">{item.description}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "48px", textAlign: "center" }}>
              <Link href="/contact#site-visit" className="btn btn-primary">
                BOOK A SITE VISIT
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
