"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface Project {
  id: string;
  name: string;
  category: "residential" | "penthouse" | "hospitality";
  categoryLabel: string;
  year: string;
  location: string;
  description: string;
  imageUrl: string;
  large?: boolean;
}

const PROJECTS: Project[] = [
  {
    id: "aurelia-sky",
    name: "The Aurelia Sky Residence",
    category: "penthouse",
    categoryLabel: "PENTHOUSE",
    year: "2026",
    location: "Dubai Marina / 8,200 sq.ft",
    description:
      "A double-height penthouse utilizing book-matched Calacatta marble, bespoke brushed brass partition lattices, and recessed indirect warm illumination.",
    imageUrl:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    large: true,
  },
  {
    id: "maison-noire",
    name: "Maison Noire Sanctuary",
    category: "residential",
    categoryLabel: "RESIDENCE",
    year: "2025",
    location: "Highland Enclave / 5,400 sq.ft",
    description:
      "Moody charcoal surfaces softened by cashmere drapery, charred timber details, and bespoke acoustic wall panelling.",
    imageUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "monolith-culinary",
    name: "Monolith Culinary Suite",
    category: "residential",
    categoryLabel: "KITCHEN ATELIER",
    year: "2025",
    location: "Palms Boulevard / 3,100 sq.ft",
    description:
      "Monolithic leathered granite islands coupled with motorized concealed pantry systems and antique bronze hardware.",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kaviar-lounge",
    name: "Kaviar Private Member's Lounge",
    category: "hospitality",
    categoryLabel: "HOSPITALITY",
    year: "2024",
    location: "Financial Center / 4,600 sq.ft",
    description:
      "Dark amber accents, bespoke velvet banquette seating, and hand-patinated metal ceilings crafting an exclusive enclave.",
    imageUrl:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sirocco-retreat",
    name: "Sirocco Master Retreat",
    category: "residential",
    categoryLabel: "SUITE",
    year: "2024",
    location: "Coastal Hills / 2,800 sq.ft",
    description:
      "Floor-to-ceiling silk headboards, fluted glass dressing wings, and custom bronze bedside sconces creating profound calmness.",
    imageUrl:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
  },
];

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [clientName, setClientName] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen">
      {/* Site Header */}
      <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <a href="#" className="brand-logo" aria-label="RAK Interiors Homepage">
            <span className="logo-text">RAK</span>
            <span className="logo-subtext">INTERIORS</span>
          </a>

          <nav
            className={`main-nav ${mobileMenuOpen ? "mobile-active" : ""}`}
            aria-label="Primary Navigation"
          >
            <ul className="nav-list">
              <li>
                <a
                  href="#about"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  ABOUT
                </a>
              </li>
              <li>
                <a
                  href="#philosophy"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  PHILOSOPHY
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  PROJECTS
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  SERVICES
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  PROCESS
                </a>
              </li>
              <li>
                <a
                  href="#materiality"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  MATERIALITY
                </a>
              </li>
            </ul>
          </nav>

          <div className="nav-actions">
            <a href="#consultation" className="btn btn-primary nav-cta">
              SCHEDULE CONSULTATION
            </a>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero-section" id="hero">
          <div className="hero-background-art" aria-hidden="true">
            <svg
              className="blueprint-canvas"
              viewBox="0 0 1440 900"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="archGrid"
                  width="60"
                  height="60"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 60 0 L 0 0 0 60"
                    fill="none"
                    stroke="#9C6F31"
                    strokeWidth="0.5"
                    strokeOpacity="0.12"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#archGrid)" />
              <circle
                cx="950"
                cy="420"
                r="280"
                stroke="#9C6F31"
                strokeOpacity="0.2"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
              <circle
                cx="950"
                cy="420"
                r="390"
                stroke="#C9A15B"
                strokeOpacity="0.1"
                strokeWidth="1"
              />
              <line
                x1="600"
                y1="120"
                x2="1350"
                y2="120"
                stroke="#9C6F31"
                strokeOpacity="0.25"
                strokeWidth="0.8"
              />
              <line
                x1="950"
                y1="80"
                x2="950"
                y2="820"
                stroke="#9C6F31"
                strokeOpacity="0.2"
                strokeWidth="0.8"
                strokeDasharray="2 4"
              />
            </svg>
          </div>

          <div className="container hero-container">
            <div className="hero-content">
              <div className="hero-meta-badge">
                <span className="chip">ESTABLISHED 2011</span>
                <span className="arch-tag">BESPOKE ARCHITECTURAL RESIDENCES</span>
              </div>

              <h1 className="hero-headline">
                Crafting Quiet <br />
                <span className="highlight-gold">Architectural</span> Luxury.
              </h1>

              <p className="hero-description">
                RAK Interiors conceives tailored residential and commercial
                sanctuaries. We synthesize pure spatial geometry, noble tactile
                materials, and warm antique accents into spaces of enduring
                serenity.
              </p>

              <div className="hero-cta-group">
                <a href="#portfolio" className="btn btn-primary">
                  EXPLORE PORTFOLIO
                </a>
                <a href="#philosophy" className="btn btn-tertiary">
                  OUR STUDIO ESSENCE <span className="arrow-icon">→</span>
                </a>
              </div>

              <div className="hero-metrics">
                <div className="metric-item">
                  <span className="metric-num">350+</span>
                  <span className="metric-label">COMMISSIONED SPACES</span>
                </div>
                <div className="metric-divider"></div>
                <div className="metric-item">
                  <span className="metric-num">15+</span>
                  <span className="metric-label">GLOBAL DESIGN ACCOLADES</span>
                </div>
                <div className="metric-divider"></div>
                <div className="metric-item">
                  <span className="metric-num">100%</span>
                  <span className="metric-label">METICULOUS DETAIL</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-frame">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
                  alt="RAK Interiors signature architectural salon with warm gold mood lighting"
                  className="hero-img"
                />
                <div className="hero-frame-accent"></div>
                <div className="hero-floating-card">
                  <span className="floating-tag">PRIVATE SANCTUARY</span>
                  <h4 className="floating-title">Villa Luminaria, Penthouse</h4>
                  <p className="floating-details">
                    Bronze Patina, Fluted Travertine & Smoked Oak
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="section philosophy-section" id="philosophy">
          <div className="container">
            <div className="section-label-wrap">
              <span className="label-md section-badge">DESIGN PHILOSOPHY</span>
            </div>

            <div className="philosophy-grid">
              <div className="philosophy-statement">
                <h2 className="display-quote">
                  &ldquo;We do not merely furnish volumes; we curate an intimate
                  dialogue between natural illumination, raw stone, and human
                  presence.&rdquo;
                </h2>
                <div className="signature-block">
                  <span className="designer-name">RAK ARCHITECTURAL ATELIER</span>
                  <span className="designer-title">
                    Founding Director of Spatial Design
                  </span>
                </div>
              </div>

              <div className="philosophy-pillars">
                <div className="pillar-card">
                  <span className="pillar-index">01</span>
                  <h3 className="pillar-title">Architectural Purity</h3>
                  <p className="pillar-text">
                    Form follows proportion and human harmony. Every transition,
                    shadow gap, and sightline is intentional and structurally
                    balanced.
                  </p>
                </div>
                <div className="pillar-card">
                  <span className="pillar-index">02</span>
                  <h3 className="pillar-title">Tactile Nobility</h3>
                  <p className="pillar-text">
                    We select living materials that patina gracefully: brushed
                    antique brass, hand-chiselled travertine, artisanal bouclé,
                    and European smoked oak.
                  </p>
                </div>
                <div className="pillar-card">
                  <span className="pillar-index">03</span>
                  <h3 className="pillar-title">Sensory Atmosphere</h3>
                  <p className="pillar-text">
                    Subtle layered lighting systems calibrate ambience from
                    luminous morning clarity to candlelit nocturnal intimacy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Portfolio */}
        <section className="section portfolio-section" id="portfolio">
          <div className="container">
            <div className="section-header-split">
              <div>
                <span className="label-md section-badge">
                  FEATURED COMMISSIONS
                </span>
                <h2 className="headline-md">Selected Living Environments</h2>
              </div>
              <div className="portfolio-filter-bar">
                {["all", "residential", "penthouse", "hospitality"].map(
                  (filter) => (
                    <button
                      key={filter}
                      className={`filter-chip ${
                        activeFilter === filter ? "active" : ""
                      }`}
                      onClick={() => setActiveFilter(filter)}
                    >
                      {filter === "all" ? "ALL WORKS" : filter.toUpperCase()}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="portfolio-showcase">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className={`project-card ${
                    project.large ? "card-large" : ""
                  }`}
                  data-category={project.category}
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
                      <h3 className="project-name">{project.name}</h3>
                      <span className="project-location">
                        {project.location}
                      </span>
                    </div>
                    <p className="project-desc">{project.description}</p>
                    <a href="#consultation" className="project-link">
                      VIEW CASE STUDY <span className="arrow">→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Disciplines / Services */}
        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-label-wrap">
              <span className="label-md section-badge">OUR DISCIPLINES</span>
              <h2 className="headline-md">Comprehensive Spatial Architecture</h2>
              <p className="services-sub">
                From initial architectural planning to custom furniture engineering
                and turnkey installation.
              </p>
            </div>

            <div className="services-grid">
              <div className="service-box">
                <div className="service-number">01</div>
                <h3 className="service-name">Bespoke Interior Architecture</h3>
                <p className="service-desc">
                  Complete spatial restructuring, volume manipulation, lighting
                  engineering, and technical drawing packages engineered down to 1mm
                  tolerance.
                </p>
                <ul className="service-points">
                  <li>Comprehensive Spatial Planning & Layout Optimization</li>
                  <li>Integrated Architectural Lighting Schemes</li>
                  <li>Permit & Authority Liaison Documentation</li>
                </ul>
              </div>

              <div className="service-box">
                <div className="service-number">02</div>
                <h3 className="service-name">Custom Joinery & Millwork</h3>
                <p className="service-desc">
                  Artisanal millwork conceived by RAK master craftsmen. Concealed
                  doors, wall panel systems, custom dressing rooms, and statement
                  book cases.
                </p>
                <ul className="service-points">
                  <li>Bespoke Dressing Closets with Integrated Lighting</li>
                  <li>Acoustic Slatted Timber & Metal Wall Paneling</li>
                  <li>Precision Engineered Hidden Storage Enclosures</li>
                </ul>
              </div>

              <div className="service-box">
                <div className="service-number">03</div>
                <h3 className="service-name">Haute Curation & FF&E</h3>
                <p className="service-desc">
                  Exclusive sourcing of collectible design pieces, limited-edition
                  European furniture, rare stone slabs, handcrafted textiles, and
                  fine art procurement.
                </p>
                <ul className="service-points">
                  <li>Direct Sourcing from Milan, Paris & Nordic Ateliers</li>
                  <li>Custom Rug & Tapestry Commissioning</li>
                  <li>Curated Art & Sculptural Object Placement</li>
                </ul>
              </div>

              <div className="service-box">
                <div className="service-number">04</div>
                <h3 className="service-name">
                  Turnkey Execution & Site Direction
                </h3>
                <p className="service-desc">
                  Rigorous on-site project direction with dedicated master
                  project managers ensuring uncompromised execution fidelity from
                  concept to key handover.
                </p>
                <ul className="service-points">
                  <li>Single-Point Accountability & Strict Timelines</li>
                  <li>Artisan Quality Control & Material Verification</li>
                  <li>White-Glove Final Staging & Handover Protocol</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Materiality Showcase */}
        <section className="section materiality-section" id="materiality">
          <div className="container">
            <div className="materiality-wrapper">
              <div className="materiality-info">
                <span className="label-md section-badge">
                  MATERIAL INTEGRITY
                </span>
                <h2 className="headline-md">The Palette of Permanent Luxury</h2>
                <p className="materiality-text">
                  At RAK Interiors, we reject synthetic shortcuts. We work directly
                  with quarries in Tuscany, bronze foundries in England, and
                  heritage timber mills across Germany to secure raw, living
                  elements that age with dignity.
                </p>

                <div className="material-swatches">
                  <div className="swatch-item">
                    <div
                      className="swatch-color"
                      style={{ background: "#9C6F31" }}
                    ></div>
                    <div className="swatch-details">
                      <span className="swatch-name">Brushed Antique Gold</span>
                      <span className="swatch-role">Primary Metal Accents</span>
                    </div>
                  </div>
                  <div className="swatch-item">
                    <div
                      className="swatch-color"
                      style={{ background: "#EEE9DF" }}
                    ></div>
                    <div className="swatch-details">
                      <span className="swatch-name">
                        Parchment & Roman Plaster
                      </span>
                      <span className="swatch-role">Tactile Wall Surfaces</span>
                    </div>
                  </div>
                  <div className="swatch-item">
                    <div
                      className="swatch-color"
                      style={{ background: "#1A1713" }}
                    ></div>
                    <div className="swatch-details">
                      <span className="swatch-name">Smoked European Oak</span>
                      <span className="swatch-role">
                        Structural Architectural Millwork
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="materiality-visual">
                <div className="blueprint-card">
                  <div className="blueprint-header">
                    <span className="bp-code">RAK-SPEC // REV 04.B</span>
                    <span className="bp-badge">ARTISAN TOLERANCE</span>
                  </div>
                  <div className="bp-schematic">
                    <svg
                      viewBox="0 0 400 240"
                      fill="none"
                      className="spec-svg"
                    >
                      <rect
                        x="20"
                        y="30"
                        width="360"
                        height="180"
                        stroke="#9C6F31"
                        strokeWidth="1"
                        strokeOpacity="0.4"
                      />
                      <line
                        x1="20"
                        y1="80"
                        x2="380"
                        y2="80"
                        stroke="#9C6F31"
                        strokeWidth="0.75"
                        strokeDasharray="2 4"
                      />
                      <line
                        x1="180"
                        y1="30"
                        x2="180"
                        y2="210"
                        stroke="#C9A15B"
                        strokeWidth="0.75"
                      />
                      <circle
                        cx="180"
                        cy="80"
                        r="16"
                        stroke="#9C6F31"
                        strokeWidth="1"
                      />
                      <circle cx="180" cy="80" r="3" fill="#C9A15B" />
                      <text
                        x="35"
                        y="60"
                        fill="#8E877C"
                        fontSize="9"
                        letterSpacing="1"
                      >
                        SECTION A-A // CEILING REVEAL
                      </text>
                      <text
                        x="200"
                        y="105"
                        fill="#EEE9DF"
                        fontSize="10"
                        fontFamily="var(--font-jost)"
                      >
                        ANTIQUE BRASS CHANNEL 12mm
                      </text>
                      <text
                        x="200"
                        y="125"
                        fill="#8E877C"
                        fontSize="9"
                      >
                        FLUSH CONCEALED PERIMETER LIGHTING
                      </text>
                      <line
                        x1="196"
                        y1="80"
                        x2="250"
                        y2="80"
                        stroke="#C9A15B"
                        strokeWidth="0.8"
                      />
                      <line
                        x1="250"
                        y1="80"
                        x2="270"
                        y2="100"
                        stroke="#C9A15B"
                        strokeWidth="0.8"
                      />
                    </svg>
                  </div>
                  <div className="bp-footer">
                    <span>DETAIL 09 : FLUSH BRASS JUNCTION</span>
                    <span>ZERO TOLERANCE ALIGNMENT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Methodology */}
        <section className="section process-section" id="process">
          <div className="container">
            <div className="section-label-wrap center">
              <span className="label-md section-badge">METHODOLOGY</span>
              <h2 className="headline-md">The RAK Execution Architecture</h2>
              <p className="process-sub">
                A disciplined, multi-phase journey translating aspirations into
                timeless physical environments.
              </p>
            </div>

            <div className="process-timeline">
              <div className="timeline-step">
                <span className="step-num">01</span>
                <div className="step-content">
                  <h3 className="step-title">Spatial Immersion</h3>
                  <p className="step-desc">
                    Detailed client vision workshops, lifestyle habit mapping,
                    site solar orientation analysis, and architectural volume
                    diagnostics.
                  </p>
                </div>
              </div>

              <div className="timeline-step">
                <span className="step-num">02</span>
                <div className="step-content">
                  <h3 className="step-title">Concept & Material Curation</h3>
                  <p className="step-desc">
                    Photorealistic 3D rendering atmospheres, custom material
                    sample presentation trays, and structural flow schematics.
                  </p>
                </div>
              </div>

              <div className="timeline-step">
                <span className="step-num">03</span>
                <div className="step-content">
                  <h3 className="step-title">Technical Engineering</h3>
                  <p className="step-desc">
                    Sub-millimeter joinery drawings, MEP coordination, mechanical
                    integration, and custom fixture prototyping.
                  </p>
                </div>
              </div>

              <div className="timeline-step">
                <span className="step-num">04</span>
                <div className="step-content">
                  <h3 className="step-title">Artisan Fabrication</h3>
                  <p className="step-desc">
                    Direct craft manufacturing in specialized joinery facilities,
                    stone slab templating, and custom metalwork patination.
                  </p>
                </div>
              </div>

              <div className="timeline-step">
                <span className="step-num">05</span>
                <div className="step-content">
                  <h3 className="step-title">White Glove Commissioning</h3>
                  <p className="step-desc">
                    Precision site installation, acoustic testing, bespoke art
                    hanging, aroma styling, and ceremonial key handover.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Patron Reviews */}
        <section className="section testimonials-section" id="reviews">
          <div className="container">
            <div className="section-label-wrap">
              <span className="label-md section-badge">
                PATRON TESTIMONIALS
              </span>
            </div>

            <div className="testimonials-slider">
              <blockquote className="testimonial-card">
                <p className="quote-text">
                  &ldquo;RAK Interiors achieved what few design firms can: a
                  monumental home that feels deeply warm, intimate, and serene.
                  Their mastery over lighting and antique metal details
                  transformed our penthouse into our private refuge.&rdquo;
                </p>
                <footer className="client-info">
                  <div className="client-avatar">RK</div>
                  <div>
                    <cite className="client-name">Rashid Al-Kuwari</cite>
                    <span className="client-title">
                      Principal, Skycrest Holdings — Dubai Marina
                    </span>
                  </div>
                </footer>
              </blockquote>

              <blockquote className="testimonial-card">
                <p className="quote-text">
                  &ldquo;The architectural rigor is extraordinary. There is not a
                  single visible seam, awkward junction, or misplaced downlight.
                  Walking through our villa feels like living inside a sculptural
                  masterpiece.&rdquo;
                </p>
                <footer className="client-info">
                  <div className="client-avatar">EC</div>
                  <div>
                    <cite className="client-name">Eleanor Cunningham</cite>
                    <span className="client-title">
                      Collector & Philanthropist — Kensington & Emirates Hills
                    </span>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* Consultation Booking */}
        <section className="section consultation-section" id="consultation">
          <div className="container">
            <div className="consultation-card">
              <div className="consultation-content">
                <span className="label-md section-badge">
                  INITIATE AN ENGAGEMENT
                </span>
                <h2 className="headline-md">Begin Your Spatial Transformation</h2>
                <p className="consultation-text">
                  We accept a limited volume of private commissions annually to
                  guarantee unfettered principal dedication. Connect with our
                  architectural studio to review your project.
                </p>

                <div className="studio-direct-details">
                  <div className="detail-row">
                    <span className="detail-label">STUDIO DIRECT</span>
                    <span className="detail-val">
                      +971 4 820 9000 / inquiries@rakinteriors.com
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">ATELIER LOCATION</span>
                    <span className="detail-val">
                      Building 04, Design District (d3), Dubai, UAE
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">GLOBAL OFFICES</span>
                    <span className="detail-val">Dubai • London • Mumbai</span>
                  </div>
                </div>
              </div>

              <div className="consultation-form-wrap">
                <form id="contact-form" className="consultation-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="client-name" className="form-label">
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      id="client-name"
                      className="form-input"
                      placeholder="e.g. Lord Alistair Vance"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="client-email" className="form-label">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        id="client-email"
                        className="form-input"
                        placeholder="name@domain.com"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="client-phone" className="form-label">
                        PHONE NUMBER
                      </label>
                      <input
                        type="tel"
                        id="client-phone"
                        className="form-input"
                        placeholder="+971 50 000 0000"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="project-type" className="form-label">
                        PROJECT SCOPE
                      </label>
                      <select id="project-type" className="form-input form-select" defaultValue="complete-residence">
                        <option value="complete-residence">
                          Full Residential Architecture
                        </option>
                        <option value="penthouse">
                          Luxury Penthouse Renovation
                        </option>
                        <option value="commercial">
                          Exclusive Commercial / Hospitality
                        </option>
                        <option value="bespoke-joinery">
                          Custom Millwork & FF&E
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="project-sqft" className="form-label">
                        APPROXIMATE AREA
                      </label>
                      <select id="project-sqft" className="form-input form-select" defaultValue="under-3000">
                        <option value="under-3000">Under 3,000 sq.ft</option>
                        <option value="3000-6000">3,000 – 6,000 sq.ft</option>
                        <option value="6000-12000">6,000 – 12,000 sq.ft</option>
                        <option value="12000+">12,000+ sq.ft Estate</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="client-message" className="form-label">
                      PROJECT SYNOPSIS & TIMELINE
                    </label>
                    <textarea
                      id="client-message"
                      className="form-input form-textarea"
                      rows={4}
                      placeholder="Describe the architectural location, key priorities, and intended handover date..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-submit"
                    disabled={isSubmitting}
                  >
                    <span>
                      {isSubmitting
                        ? "TRANSMITTING INQUIRY..."
                        : "SUBMIT COMMISSION INQUIRY"}
                    </span>
                  </button>

                  {formSubmitted && (
                    <div className="form-feedback success">
                      Thank you, {clientName || "Patron"}. Your architectural
                      commission inquiry has been logged with RAK Interiors Atelier.
                      Our spatial partner will review your requirements and reach
                      out within 24 hours.
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                RAK <span className="gold-text">INTERIORS</span>
              </div>
              <p className="footer-tagline">
                Architecture • Interior Sanctuaries • Haute Furniture Ateliers.
                Designed with restraint, crafted with noble elements.
              </p>
            </div>

            <div className="footer-columns">
              <div className="footer-col">
                <h4 className="footer-heading">NAVIGATION</h4>
                <ul>
                  <li>
                    <a href="#about">The Studio</a>
                  </li>
                  <li>
                    <a href="#philosophy">Design Ethos</a>
                  </li>
                  <li>
                    <a href="#portfolio">Selected Portfolios</a>
                  </li>
                  <li>
                    <a href="#services">Practice Areas</a>
                  </li>
                  <li>
                    <a href="#process">The Protocol</a>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <h4 className="footer-heading">ATELIERS</h4>
                <ul>
                  <li>
                    <span className="city">DUBAI</span> — d3 Design District
                  </li>
                  <li>
                    <span className="city">LONDON</span> — Mayfair, W1
                  </li>
                  <li>
                    <span className="city">MUMBAI</span> — Bandra West
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <h4 className="footer-heading">CONNECT</h4>
                <ul>
                  <li>
                    <a href="#consultation">Private Consultations</a>
                  </li>
                  <li>
                    <a href="mailto:inquiries@rakinteriors.com">
                      inquiries@rakinteriors.com
                    </a>
                  </li>
                  <li>
                    <a href="#">Instagram @rakinteriors</a>
                  </li>
                  <li>
                    <a href="#">Architectural Digest Feature</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="copyright">© 2026 RAK INTERIORS. ALL RIGHTS RESERVED.</p>
            <div className="legal-links">
              <a href="#">PRIVACY POLICY</a>
              <span className="bullet">•</span>
              <a href="#">TERMS OF COMMISSION</a>
              <span className="bullet">•</span>
              <a href="#">ARCHITECTURAL ARCHIVE</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
