"use client";

import React, { useState } from "react";
import Img from "@/components/Img";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FourWaysDoors from "@/components/FourWaysDoors";
import ExpandingArchBanner from "@/components/ExpandingArchBanner";
import InvisibleLuxuryShowcase from "@/components/InvisibleLuxuryShowcase";
import WorkshopJoinerySection from "@/components/WorkshopJoinerySection";
import CurationsHorizontalTrack from "@/components/CurationsHorizontalTrack";
import PracticeNumbersBand from "@/components/PracticeNumbersBand";
import ProjectBriefWizard from "@/components/ProjectBriefWizard";
import HomeGsapAnimator from "@/components/HomeGsapAnimator";
import HomeHero from "@/components/HomeHero";
import ConsultantModal from "@/components/ConsultantModal";
import { BLOG_POSTS } from "@/data/sitemap";

const FOUR_WAYS = [
  {
    eyebrow: "CUSTOMISED INTERIORS",
    title: "Residential & Commercial",
    href: "/interiors",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
  },
  {
    eyebrow: "END-TO-END HASSLE-FREE",
    title: "Turnkey Solutions",
    href: "/services#turnkey-interior-solutions",
    image: "/images/portfolio/Hima/DSC05692.webp",
  },
  {
    eyebrow: "MODULAR & BESPOKE",
    title: "Kitchens & Wardrobes",
    href: "/interiors/residential",
    image: "/images/portfolio/khalid/22.webp",
  },
  {
    eyebrow: "1,00,000 SQ.FT FACTORY",
    title: "German-Machined Joinery",
    href: "/about#our-manufacturing",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
  },
];

const CURATED_WORKS = [
  {
    num: "01",
    title: "Modular Island & Galley Kitchens",
    meta: "15+ Finishes · 1,000+ Shades · German Precision",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "02",
    title: "Executive & Commercial Spaces",
    meta: "Turnkey Fit-Out · Dubai & UAE · End-to-End",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "03",
    title: "Bespoke Bedroom & Wardrobe Suites",
    meta: "10-Year Warranty · Customised Comfort",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "04",
    title: "Living, Dining & Theatre Units",
    meta: "45-Day Handover · Lifetime Service Support",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
  },
];

const GALLERY_STRIP_IMAGES = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80",
];

const SIX_STAGES = [
  {
    num: "01",
    title: "Understanding Client Needs",
    desc: "Our work begins the moment you share your ideas, lifestyle requirements, and space aspirations with our design team.",
    tags: ["Requirements", "Lifestyle", "Site Survey", "Space Study"],
  },
  {
    num: "02",
    title: "Initial Quotation & Booking",
    desc: "A transparent initial quotation is prepared from gathered requirements so you can initiate the design phase with clarity.",
    tags: ["Initial Quote", "Scope", "Booking", "Timeline"],
  },
  {
    num: "03",
    title: "3D Design & Submission",
    desc: "Our designers translate your brief into detailed 3D drawings and layout concepts for your review and approval.",
    tags: ["3D Drawings", "Layouts", "1,000+ Shades", "Approval"],
  },
  {
    num: "04",
    title: "Final Quote & Material Sign-Off",
    desc: "Choose from 15+ finish types and climate-tested materials before our engineering team locks the final production schedule.",
    tags: ["15+ Finishes", "Material Tray", "Final Quote", "Sign-Off"],
  },
  {
    num: "05",
    title: "1,00,000 Sq.Ft Production",
    desc: "Crafted with German machinery in our modular factory and installed by our dedicated teams to match approved drawings.",
    tags: ["German CNC", "Factory Build", "Quality Check", "Site Fit-Out"],
  },
  {
    num: "06",
    title: "Handover & Lifetime Support",
    desc: "Key handover within 45–65 working days, backed by a 10-year manufacturing product warranty and lifetime service support.",
    tags: ["45-Day Handover", "10-Yr Warranty", "Inspection", "Lifetime Care"],
  },
];

export default function Home() {
  const [spaceKind, setSpaceKind] = useState<"home" | "commercial">("home");
  const [configuration, setConfiguration] = useState("Villa");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [consultantOpen, setConsultantOpen] = useState(false);

  const handleBriefSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <HomeGsapAnimator>
      <div className="rak-app-wrapper">
        <SiteHeader />

      <main>
        {/* 1. Hero Section (True-Quality Hosted Video) */}
        <HomeHero />

        {/* 3. Engineered Craftsmanship Quality (Exact Snapshot Layout) */}
        <section className="section nits-craft-section" id="craftsmanship">
          <div className="container nits-craft-grid">
            <div className="nits-craft-media">
              <div className="nits-figure-main">
                <Img
                  src="/images/portfolio/lakshmanan/img 10.webp"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt="RAK Interiors bespoke living room with custom sofa and statement lighting"
                  className="nits-cover-img"
                />
              </div>
              <div className="nits-figure-inset">
                <Img
                  src="/images/portfolio/lakshmanan/img 35.webp"
                  sizes="(max-width: 1024px) 60vw, 25vw"
                  alt="RAK Interiors modular kitchen and illuminated crockery display"
                  className="nits-cover-img"
                />
              </div>
            </div>

            <div className="nits-craft-content">
              <span className="nits-craft-eyebrow">
                <span className="nits-eyebrow-dash" aria-hidden="true"></span>
                SINCE 2011 · BEAUTY &amp; COMFORT
              </span>
              <h2 className="nits-craft-headline">
                Engineered <br />
                Craftsmanship <br />
                Since 2011
              </h2>
              <p className="nits-craft-lead">
                RAK Interiors has been ceaseless since 2011—designing beautiful
                homes, cozy bedrooms, modular kitchens, and commercial spaces
                considering not just beauty, but comfort. Once you sign in, your
                dream becomes our dream too.
              </p>

              <div className="nits-craft-pillars">
                <div className="nits-craft-pillar">
                  <span className="nits-pillar-tick" aria-hidden="true"></span>
                  <h3 className="nits-craft-pillar-title">
                    DESIGNED FOR COMFORT &amp; BEAUTY
                  </h3>
                  <p className="nits-craft-pillar-copy">
                    Whether it is a bedroom to sink into, a theatre unit, or a
                    kitchen that modulates with your culinary passion, every
                    detail is tailored to you.
                  </p>
                </div>
                <div className="nits-craft-pillar">
                  <span className="nits-pillar-tick" aria-hidden="true"></span>
                  <h3 className="nits-craft-pillar-title">
                    GERMAN PRECISION &amp; CLIMATE-TESTED MATERIALS
                  </h3>
                  <p className="nits-craft-pillar-copy">
                    15+ finish types and 1,000+ colour shades crafted with
                    state-of-the-art German machinery and tested for regional
                    climatic variations.
                  </p>
                </div>
                <div className="nits-craft-pillar">
                  <span className="nits-pillar-tick" aria-hidden="true"></span>
                  <h3 className="nits-craft-pillar-title">
                    10-YEAR WARRANTY &amp; LIFETIME SERVICE
                  </h3>
                  <p className="nits-craft-pillar-copy">
                    Trusted by 12,400+ happy customers with end-to-end turnkey
                    delivery and a 10-year manufacturing product warranty.
                  </p>
                </div>
              </div>

              {/* OUR WORK CYCLE Section on the Home page */}
              <div className="nits-craft-cta">
                <button
                  type="button"
                  className="nits-outline-btn"
                  onClick={() => setConsultantOpen(true)}
                >
                  TALK TO CONSULTANT <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Four Ways to Work With Us (Arched Doors Scroll Reveal) */}
        <FourWaysDoors items={FOUR_WAYS} />

        {/* 5. The Homes and Businesses We Design (01 Homes / 02 Businesses) */}
        <section className="section nits-sectors-section" id="interiors">
          <div className="container nits-doors-container">
            <div className="nits-section-head">
              <span className="nits-craft-eyebrow">
                <span className="nits-eyebrow-dash" aria-hidden="true"></span>
                WHO WE DESIGN FOR
              </span>
              <h2 className="nits-doors-headline">
                The homes and <br />
                businesses we design.
              </h2>
            </div>

            <div className="nits-sectors-rows">
              <div className="nits-sector-row">
                <div className="nits-sector-left">
                  <span className="nits-sector-num">01</span>
                  <h3 className="nits-sector-title">Homes</h3>
                </div>
                <p className="nits-sector-desc">
                  We design and craft{" "}
                  <Link href="/interiors/residential#villa-interiors">villas</Link>,{" "}
                  <Link href="/interiors/residential#apartment-interiors">
                    apartments
                  </Link>
                  ,{" "}
                  <Link href="/interiors/residential#townhouse-interiors">
                    townhouses
                  </Link>{" "}
                  and{" "}
                  <Link href="/interiors/residential#penthouse-interiors">
                    penthouses
                  </Link>{" "}
                  — from island, L-shaped, U-shaped and galley kitchens to
                  wardrobes, TV units, prayer units, dressing units, dining
                  spaces and{" "}
                  <Link href="/interiors/residential#full-home-interiors">
                    full home interiors
                  </Link>{" "}
                  with 15+ finish types and 1,000+ colour shades.
                </p>
              </div>

              <div className="nits-sector-row">
                <div className="nits-sector-left">
                  <span className="nits-sector-num">02</span>
                  <h3 className="nits-sector-title">Businesses</h3>
                </div>
                <p className="nits-sector-desc">
                  For workplaces and hospitality venues:{" "}
                  <Link href="/interiors/commercial#office-interiors">
                    office interiors
                  </Link>{" "}
                  and{" "}
                  <Link href="/interiors/commercial#corporate-interiors">
                    corporate interiors
                  </Link>
                  ,{" "}
                  <Link href="/interiors/commercial#retail-interiors">
                    retail interiors
                  </Link>
                  ,{" "}
                  <Link href="/interiors/commercial#restaurant-interiors">
                    restaurants
                  </Link>
                  ,{" "}
                  <Link href="/interiors/commercial#hotel-interiors">
                    hotel interiors
                  </Link>{" "}
                  and{" "}
                  <Link href="/interiors/commercial#salon-beauty-interiors">
                    salon &amp; beauty interiors
                  </Link>{" "}
                  — delivered by our 500+ professionals with end-to-end turnkey
                  execution.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Marquee Strip */}
        <section className="nits-marquee-section" aria-hidden="true">
          <div className="nits-marquee-track">
            <span>Since 2011</span>
            <span>—</span>
            <span>12,400+ Happy Customers</span>
            <span>—</span>
            <span>1,00,000 Sq.Ft Modular Factory</span>
            <span>—</span>
            <span>15+ Finish Types</span>
            <span>—</span>
            <span>1,000+ Colour Shades</span>
            <span>—</span>
            <span>10-Year Manufacturing Warranty</span>
            <span>—</span>
            <span>45 Working Days Handover</span>
            <span>—</span>
            <span>12,400+ Happy Customers</span>
            <span>—</span>
            <span>1,00,000 Sq.Ft Modular Factory</span>
          </div>
        </section>

        {/* 7. Our Philosophy Statement */}
        <section className="section nits-philosophy-banner" id="philosophy">
          <div className="container nits-doors-container">
            <span className="nits-craft-eyebrow">
              <span className="nits-eyebrow-dash nits-eyebrow-dash-gold" aria-hidden="true"></span>
              OUR PROMISE
            </span>
            <h2 className="nits-philosophy-headline">
              Once You Sign In, <br />
              <span className="nits-philosophy-gold">
                Your Dream Becomes Our Dream Too.
              </span>
            </h2>
          </div>
        </section>

        {/* 8. Expanding Arch Portal Banner (Scroll-Driven) */}
        <ExpandingArchBanner />

        {/* 9. What Luxury Actually Is (Full-Bleed Interactive Showcase) */}
        <InvisibleLuxuryShowcase />

        {/* 10. Joinery From Our Own Workshop */}
        <WorkshopJoinerySection />

        {/* 11. Selected Work / Our Curations (Horizontal Scroll Track) */}
        <CurationsHorizontalTrack works={CURATED_WORKS} />

        {/* 12 & 13. Dark Gallery Strip + The Practice, In Numbers */}
        <PracticeNumbersBand images={GALLERY_STRIP_IMAGES} />

        {/* 14. Six Stages, One Accountable Partner */}
        <section className="section process-section" id="process">
          <div className="container">
            <div className="nits-workflow-header">
              <div>
                <span className="nits-craft-eyebrow">
                  <span
                    className="nits-eyebrow-dash nits-eyebrow-dash-gold"
                    aria-hidden="true"
                  ></span>
                  OUR WORK CYCLE
                </span>
                <h2 className="nits-doors-headline">
                  From First Sketch <br />
                  To Key Handover.
                </h2>
              </div>
              <p className="nits-body-copy" style={{ maxWidth: "420px" }}>
                A disciplined end-to-end work cycle—delivering compact projects
                within 45 working days and larger spaces within 65 working days,
                backed by lifetime service support.
              </p>
            </div>

            <div className="nits-workflow-strip">
              {SIX_STAGES.map((stage) => (
                <div key={stage.num} className="nits-workflow-card">
                  <span className="step-num">{stage.num}</span>
                  <h3 className="step-title">{stage.title}</h3>
                  <p className="step-desc">{stage.desc}</p>
                  <div className="nits-stage-tags">
                    {stage.tags.map((tag) => (
                      <span key={tag} className="nits-stage-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 15. Guides From the Studio (Blog) */}
        <section className="section nits-guides-section" id="blog">
          <div className="container nits-doors-container">
            <div className="nits-workflow-header">
              <div>
                <span className="nits-craft-eyebrow">
                  <span
                    className="nits-eyebrow-dash nits-eyebrow-dash-gold"
                    aria-hidden="true"
                  ></span>
                  NEWS &amp; UPDATES
                </span>
                <h2 className="nits-doors-headline">
                  Guides from <br />
                  the studio.
                </h2>
              </div>
              <Link href="/blog" className="btn btn-tertiary">
                ALL NEWS &amp; UPDATES <span className="arrow-icon">→</span>
              </Link>
            </div>

            <div className="nits-guides-grid">
              {BLOG_POSTS.map((post, idx) => (
                <article key={post.slug} className="nits-guide-card">
                  <div className="nits-guide-thumb">
                    <Img
                      src={GALLERY_STRIP_IMAGES[idx]}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      alt={post.title}
                      className="nits-cover-img"
                      loading="lazy"
                    />
                  </div>
                  <span className="nits-guide-meta">
                    {post.category} · {post.date}
                  </span>
                  <h3 className="nits-guide-title">{post.title}</h3>
                  <p className="nits-guide-excerpt">{post.excerpt}</p>
                  <Link href="/blog" className="nits-guide-read">
                    READ <span>→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 16. Start a Project: 7-Step Interactive Brief Wizard */}
        <ProjectBriefWizard />
      </main>

      <SiteFooter />
      {consultantOpen && (
        <ConsultantModal onClose={() => setConsultantOpen(false)} />
      )}
      </div>
    </HomeGsapAnimator>
  );
}
