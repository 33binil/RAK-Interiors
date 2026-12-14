import React from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SERVICES_LIST } from "@/data/sitemap";

export default function ServicesPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <section className="section page-hero-section">
          <div className="container">
            <span className="label-md section-badge">SERVICES // DISCIPLINES</span>
            <h1 className="headline-lg">Turnkey Interior Solutions</h1>
            <p className="hero-description" style={{ marginTop: "16px" }}>
              Eight integrated architectural and fit-out disciplines delivered
              under one roof across the UAE.
            </p>
          </div>
        </section>

        <section className="section services-section" style={{ paddingTop: "64px" }}>
          <div className="container">
            <div className="services-grid">
              {SERVICES_LIST.map((service) => (
                <div key={service.slug} id={service.slug} className="service-box">
                  <div className="service-number">{service.number}</div>
                  <h2 className="service-name">{service.title}</h2>
                  <p className="service-desc">{service.description}</p>
                  <ul className="service-points">
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "48px", textAlign: "center" }}>
              <Link href="/contact#quote" className="btn btn-primary">
                GET A QUOTE FOR YOUR PROJECT
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
