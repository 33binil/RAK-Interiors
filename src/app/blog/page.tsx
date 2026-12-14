import React from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { BLOG_POSTS } from "@/data/sitemap";

export default function BlogPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <section className="section page-hero-section">
          <div className="container">
            <span className="label-md section-badge">BLOG // JOURNAL</span>
            <h1 className="headline-lg">Architectural Perspectives</h1>
            <p className="hero-description" style={{ marginTop: "16px" }}>
              Insights on residential interior architecture, turnkey UAE fit-out,
              lighting design, and tactile materiality from our studio.
            </p>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="services-grid">
              {BLOG_POSTS.map((post) => (
                <article key={post.slug} className="service-box">
                  <span className="label-md section-badge">
                    {post.category} • {post.date}
                  </span>
                  <h2 className="service-name">{post.title}</h2>
                  <p className="service-desc">{post.excerpt}</p>
                  <Link href="/contact#consultation" className="project-link">
                    DISCUSS WITH OUR STUDIO <span>→</span>
                  </Link>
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
