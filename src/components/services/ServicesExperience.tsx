"use client";

import React, { useEffect, useRef, useState } from "react";
import Img from "@/components/Img";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES_LIST } from "@/data/sitemap";

gsap.registerPlugin(ScrollTrigger);

const P = "/images/portfolio";

/* Preview image shown beside the cursor for each service row */
const SERVICE_IMAGES: Record<string, string> = {
  "interior-design": `${P}/gireesh_chandran/NOV_0134.webp`,
  "space-planning": `${P}/Rajesh_Divya/NOV_0119.webp`,
  "3d-design-visualization": `${P}/MIDHUN_MURALI/Artboard 18.webp`,
  "fit-out-execution": `${P}/gireesh_chandran/NOV_0082.webp`,
  renovation: `${P}/Dr_Deepak/NOV_6395.JPG.webp`,
  "lighting-design": `${P}/RKK_PILLAI/Artboard 4.webp`,
  "material-finish-selection": `${P}/gireesh_chandran/NOV_0212.webp`,
  "turnkey-interior-solutions": "/images/turnkey-solutions.jpg",
};

const HERO_IMAGE = `${P}/lakshmanan/img 14.webp`;
const WIDE_IMAGE = `${P}/Renjish_Antony/NOV_3064.webp`;

const AUDIENCES = [
  {
    href: "/interiors/residential",
    image: `${P}/Anooja_anoop/NOV_6671.webp`,
    position: "78% 50%",
    tags: "Villas · Apartments · Penthouses · Townhouses",
    title: "Residential interiors",
  },
  {
    href: "/interiors/commercial",
    image: `${P}/Neethu/NOV_8991.webp`,
    position: "50% 50%",
    tags: "Offices · Retail · Restaurants · Hotels · Salons",
    title: "Commercial interiors",
  },
];

const STATEMENT =
  "Every handover between two companies is a place for a project to go wrong. We removed the handovers.";
const STATEMENT_GOLD_FROM = 14;

const STAGES = [
  {
    title: "Initial Consultation",
    desc: "We meet on site or at the studio to understand how you live or work, your budget, timeline and the feeling you want the space to hold.",
    tags: ["Site visit", "Brief", "Budget"],
    icon: "chat",
  },
  {
    title: "Design & Development",
    desc: "Concept boards, space planning and photorealistic 3D views, refined with you until every room is resolved before work begins.",
    tags: ["Concept", "Layouts", "3D views"],
    icon: "compass",
  },
  {
    title: "Material Selection",
    desc: "Stone, timber, metal and textiles chosen from physical samples, with finishes matched to light, use and maintenance.",
    tags: ["Samples", "Finishes", "Sourcing"],
    icon: "layers",
  },
  {
    title: "Project Planning",
    desc: "Shop drawings, MEP coordination, authority approvals and a fixed programme with itemised costs before site work starts.",
    tags: ["Drawings", "Approvals", "Programme"],
    icon: "calendar",
  },
  {
    title: "Design Implementation",
    desc: "Our site engineers and in-house joinery deliver the fit-out, with one project manager accountable from first day to handover.",
    tags: ["Fit-out", "Joinery", "Quality control"],
    icon: "build",
  },
  {
    title: "Post-Project Follow-Up",
    desc: "White-glove handover, a final walkthrough together and after-care support once you have settled into the space.",
    tags: ["Handover", "Snagging", "After-care"],
    icon: "check",
  },
];

const FAQS = [
  {
    q: "Do I need to hire a designer and a contractor separately?",
    a: "No. RAK Interiors designs, engineers, manufactures and installs under a single contract, so one team is accountable for the drawing and the finished room.",
  },
  {
    q: "Which services do you offer?",
    a: "Interior design, space planning, 3D visualisation, fit-out and execution, renovation, lighting design, material and finish selection, and complete turnkey interiors.",
  },
  {
    q: "Where do you work?",
    a: "Across the UAE — Dubai, Abu Dhabi and the wider Emirates — on villas, apartments, penthouses and townhouses as well as offices, retail, hospitality and salons.",
  },
  {
    q: "How does a project start?",
    a: "With a conversation and a site visit. We understand the brief, measure the space and come back with a considered proposal, scope and budget range.",
  },
  {
    q: "Will I see the design before it is built?",
    a: "Yes. Every space is presented in photorealistic 3D with material and lighting studies, so you can approve each decision before anything is made.",
  },
];

function StageIcon({ name }: { name: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "chat":
      return (
        <svg {...common}>
          <path d="M4 5h16v10H9l-4 4v-4H4z" />
          <path d="M8 9h8M8 12h5" />
        </svg>
      );
    case "compass":
      return (
        <svg {...common}>
          <path d="M12 3v3M12 6l-6 15M12 6l6 15M8 15h8" />
          <circle cx="12" cy="5" r="1.5" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="M3 8l9-4 9 4-9 4z" />
          <path d="M3 12l9 4 9-4M3 16l9 4 9-4" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="15" rx="1" />
          <path d="M3.5 9.5h17M8 3v4M16 3v4M8 13h3M8 16h6" />
        </svg>
      );
    case "build":
      return (
        <svg {...common}>
          <path d="M3 21h18M5 21V10l7-5 7 5v11" />
          <path d="M9 21v-6h6v6" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M4 20V6l5-3v17M9 20h11V9l-5 3" />
          <path d="M12 15l2 2 4-4" />
        </svg>
      );
  }
}

export default function ServicesExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [activeService, setActiveService] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  /* ---------- Cursor-following preview for the service list ---------- */
  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    gsap.set(preview, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(preview, "x", { duration: 0.55, ease: "power3.out" });
    const yTo = gsap.quickTo(preview, "y", { duration: 0.55, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  /* ---------- Scroll animations ---------- */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 900px)",
      },
      (context) => {
        const { motion, desktop } = context.conditions as {
          motion: boolean;
          desktop: boolean;
        };

        if (!motion) {
          gsap.set(root.querySelectorAll(".ab-stmt-word"), { color: "#2B2621" });
          return;
        }

        gsap.set(root.querySelectorAll(".ab-word-inner"), { yPercent: 110, y: 0 });

        /* 1. Hero */
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(".ab-hero-img", { scale: 1.18, duration: 2.2, ease: "power2.out" }, 0)
          .from(".ab-hero .ab-eyebrow, .ab-hero-kicker", { y: 20, opacity: 0, duration: 1, stagger: 0.1 }, 0.3)
          .to(".ab-hero .ab-word-inner", { yPercent: 0, y: 0, duration: 1.3, stagger: 0.09 }, 0.45)
          .from(".ab-hero-desc, .ab-hero-actions", { y: 24, opacity: 0, duration: 1, stagger: 0.12 }, 1);

        const heroScroll = {
          trigger: ".ab-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.to(".ab-hero-card", {
          clipPath: desktop ? "inset(0% 7% 0% 7% round 32px)" : "inset(0% 6% 0% 6% round 22px)",
          ease: "none",
          scrollTrigger: heroScroll,
        });
        gsap.to(".ab-hero-img", { yPercent: 12, ease: "none", scrollTrigger: heroScroll });
        const heroInset = () => 24 + window.innerWidth * (desktop ? 0.07 : 0.06);
        gsap.to(".ab-hero-content", {
          y: -60,
          opacity: 0.35,
          paddingLeft: heroInset,
          paddingRight: heroInset,
          ease: "none",
          scrollTrigger: { ...heroScroll, invalidateOnRefresh: true },
        });

        /* 2. What we do */
        gsap.from(".sv-what .ab-eyebrow", {
          opacity: 0,
          x: -20,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".sv-what", start: "top 80%", once: true },
        });
        gsap.to(".sv-what .ab-word-inner", {
          yPercent: 0,
          y: 0,
          duration: 1.2,
          stagger: 0.07,
          ease: "power4.out",
          scrollTrigger: { trigger: ".sv-what", start: "top 75%", once: true },
        });
        gsap.utils.toArray<HTMLElement>(".sv-row").forEach((row) => {
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 88%", once: true } })
            .fromTo(row.querySelector(".sv-row-rule"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power3.inOut" })
            .from(
              row.querySelectorAll(".sv-row-num, .sv-row-title, .sv-row-desc, .sv-row-tags"),
              { y: 24, opacity: 0, duration: 0.85, stagger: 0.07, ease: "power3.out" },
              0.2
            );
        });

        /* 3. Homes and workplaces */
        gsap.to(".sv-for .ab-word-inner", {
          yPercent: 0,
          y: 0,
          duration: 1.2,
          stagger: 0.07,
          ease: "power4.out",
          scrollTrigger: { trigger: ".sv-for", start: "top 75%", once: true },
        });
        gsap.from(".sv-for .ab-eyebrow", {
          opacity: 0,
          x: -20,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".sv-for", start: "top 80%", once: true },
        });
        gsap.utils.toArray<HTMLElement>(".sv-for-card").forEach((card, i) => {
          gsap.fromTo(
            card.querySelector(".sv-for-media"),
            {
              clipPath: "inset(12% 10% 12% 10%)",
              rotate: i === 0 ? -1.5 : 1.5,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              rotate: 0,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 95%",
                end: "top 30%",
                scrub: true,
              },
            }
          );
          gsap.fromTo(
            card.querySelector("img"),
            { scale: 1.3 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
          gsap.from(card.querySelectorAll(".sv-for-tags, .sv-for-title"), {
            y: 16,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 50%", once: true },
          });
        });

        /* 4. Statement (pinned word reveal) */
        // Only the gold words change colour: including the already-dark ones
        // would leave most of the pinned scroll with nothing visibly happening.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".sv-statement",
              start: "top top",
              end: "+=70%",
              pin: true,
              scrub: 0.6,
            },
          })
          .to(root.querySelectorAll(".sv-statement .ab-stmt-word.is-gold"), {
            color: "#2B2621",
            stagger: 0.12,
            ease: "none",
            duration: 0.5,
          });
        gsap.from(".sv-statement .ab-eyebrow, .sv-statement .ab-stmt-text", {
          y: 40,
          opacity: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".sv-statement", start: "top 75%", once: true },
        });

        /* 5. CTA + wide image */
        gsap.from(".sv-cta > *", {
          y: 24,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".sv-cta", start: "top 85%", once: true },
        });
        gsap.fromTo(
          ".sv-cta-line path",
          { strokeDashoffset: 900 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: ".sv-cta-wrap", start: "top 90%", end: "bottom 30%", scrub: true },
          }
        );
        gsap.fromTo(
          ".sv-wide .ab-wide-frame",
          { clipPath: desktop ? "inset(0% 18% 0% 18% round 18px)" : "inset(0% 6% 0% 6% round 14px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: { trigger: ".sv-wide", start: "top 90%", end: "top 10%", scrub: true },
          }
        );
        gsap.fromTo(
          ".sv-wide .ab-wide-img",
          { scale: 1.25, yPercent: -6 },
          {
            scale: 1,
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: ".sv-wide", start: "top bottom", end: "bottom top", scrub: true },
          }
        );

        /* 6. Six stages */
        gsap.fromTo(
          ".sv-stages-panel",
          {
            clipPath: desktop ? "inset(0px 16px 0px 16px round 20px)" : "inset(0px 8px 0px 8px round 14px)",
          },
          {
            // no transform here: a transformed parent would break the pinned stage track
            clipPath: "inset(0px 0px 0px 0px round 0px)",
            ease: "none",
            scrollTrigger: { trigger: ".sv-stages", start: "top bottom", end: "top 15%", scrub: true },
          }
        );
        gsap.to(".sv-stages .ab-word-inner", {
          yPercent: 0,
          y: 0,
          duration: 1.2,
          stagger: 0.07,
          ease: "power4.out",
          scrollTrigger: { trigger: ".sv-stages", start: "top 60%", once: true },
        });
        gsap.from(".sv-stages .ab-eyebrow, .sv-stages-lead", {
          y: 20,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".sv-stages", start: "top 60%", once: true },
        });

        const track = root.querySelector<HTMLElement>(".sv-stage-track");
        const viewport = root.querySelector<HTMLElement>(".sv-stage-viewport");
        if (desktop && track && viewport) {
          // Travel until the last card's right edge lines up with the container's right edge
          const distance = () => {
            const last = track.lastElementChild as HTMLElement | null;
            if (!last) return 0;
            const inset = parseFloat(getComputedStyle(viewport).paddingLeft) || 0;
            const end =
              inset + last.getBoundingClientRect().right - track.getBoundingClientRect().left;
            return Math.max(0, end - (viewport.clientWidth - inset));
          };
          const stageTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".sv-stages-pin",
              start: "top top",
              end: () => `+=${distance() + window.innerHeight * 0.4}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
          stageTl
            .fromTo(".sv-stage-wave path", { strokeDashoffset: 1600 }, { strokeDashoffset: 0, ease: "none", duration: 0.35 }, 0)
            .to(track, { x: () => -distance(), ease: "none", duration: 1 }, 0.05);
          gsap.from(".sv-stage-card", {
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: ".sv-stages-pin", start: "top 70%", once: true },
          });
        } else {
          gsap.fromTo(
            ".sv-stage-wave path",
            { strokeDashoffset: 1600 },
            {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: { trigger: ".sv-stages-pin", start: "top 80%", end: "top 30%", scrub: true },
            }
          );
          gsap.utils.toArray<HTMLElement>(".sv-stage-card").forEach((card) => {
            gsap.from(card, {
              y: 40,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 90%", once: true },
            });
          });
        }

        /* 7. FAQ */
        gsap.to(".sv-faq .ab-word-inner", {
          yPercent: 0,
          y: 0,
          duration: 1.2,
          stagger: 0.07,
          ease: "power4.out",
          scrollTrigger: { trigger: ".sv-faq", start: "top 75%", once: true },
        });
        gsap.from(".sv-faq .ab-eyebrow, .sv-faq-item", {
          y: 24,
          opacity: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: ".sv-faq", start: "top 75%", once: true },
        });
      }
    );

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  const splitWords = (text: string) =>
    text.split(" ").map((w, i) => (
      <React.Fragment key={i}>
        <span className="ab-word">
          <span className="ab-word-inner">{w}</span>
        </span>{" "}
      </React.Fragment>
    ));

  return (
    <div ref={rootRef} className="ab-root sv-root">
      {/* ================= HERO ================= */}
      <section className="ab-hero" aria-labelledby="sv-hero-title">

        <div className="ab-hero-card">
          <Img priority className="ab-hero-img" src={HERO_IMAGE} alt="Marble double-height lobby designed and built by RAK Interiors" sizes="(max-width: 760px) 350vw, 100vw" />
          <div className="ab-hero-scrim" aria-hidden="true" />

          <div className="container ab-hero-content">
            <span className="ab-eyebrow ab-eyebrow--light">
              <span className="ab-dash" aria-hidden="true" />
              Services
            </span>
            <h1 id="sv-hero-title" className="ab-hero-title sv-hero-title">
              <span className="ab-hero-kicker">
                Interior design, fit-out &amp; turnkey interiors across the UAE
              </span>{" "}
              {splitWords("From concept to completion.")}
            </h1>

            <div className="ab-hero-bottom">
              <p className="ab-hero-desc">
                Eight integrated interior design and fit-out disciplines delivered
                under one roof — designed, engineered and built by the same team.
              </p>
              <div className="ab-hero-actions">
                <Link href="/contact#quote" className="ab-btn-gold">
                  Get a quote <span aria-hidden="true">→</span>
                </Link>
                <Link href="/portfolio" className="ab-btn-text">
                  See the work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT WE DO ================= */}
      <section className="sv-what" aria-labelledby="sv-what-title">
        <div className="container">
          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            What we do
          </span>
          <h2 id="sv-what-title" className="ab-display sv-display">
            {splitWords("Design, detailing")}
            <br />
            {splitWords("and delivery.")}
          </h2>

          <ol className="sv-list" onMouseLeave={() => setActiveService(null)}>
            {SERVICES_LIST.map((service) => (
              <li
                key={service.slug}
                id={service.slug}
                className={`sv-row ${activeService === service.slug ? "is-active" : ""}`}
                onMouseEnter={() => setActiveService(service.slug)}
              >
                <span className="sv-row-rule" aria-hidden="true" />
                <span className="sv-row-num">{service.number}</span>
                <div className="sv-row-main">
                  <h3 className="sv-row-title">{service.title}</h3>
                  <p className="sv-row-desc">{service.description}</p>
                </div>
                <p className="sv-row-tags">
                  {service.points.join(" / ")}
                </p>
                <span className="sv-row-arrow" aria-hidden="true">→</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Floating preview that follows the cursor */}
        <div
          ref={previewRef}
          className={`sv-preview ${activeService ? "is-visible" : ""}`}
          aria-hidden="true"
        >
          <div className="sv-preview-inner">
            {SERVICES_LIST.map((service) => (
              <Img
                key={service.slug}
                src={SERVICE_IMAGES[service.slug]}
                sizes="(max-width: 899px) 100vw, 45vw"
                alt=""
                loading="lazy"
                className={activeService === service.slug ? "is-current" : ""}
              />
            ))}
            <span className="sv-preview-dot" />
          </div>
        </div>
      </section>

      {/* ================= WHO IT IS FOR ================= */}
      <section className="sv-for" aria-labelledby="sv-for-title">
        <div className="container">
          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            Who it is for
          </span>
          <h2 id="sv-for-title" className="ab-display sv-display">
            {splitWords("Homes and")}
            <br />
            {splitWords("workplaces.")}
          </h2>

          <div className="sv-for-grid">
            {AUDIENCES.map((a) => (
              <Link key={a.title} href={a.href} className="sv-for-card">
                <div className="sv-for-media">
                  <Img src={a.image} alt={a.title} sizes="(max-width: 760px) 100vw, 33vw" style={{ objectPosition: a.position }} />
                </div>
                <span className="sv-for-tags">{a.tags}</span>
                <span className="sv-for-title">{a.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATEMENT ================= */}
      <section className="ab-statement sv-statement">
        <div className="container ab-statement-inner">
          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            Why it is structured this way
          </span>
          <p className="ab-stmt-text sv-stmt-text">
            {STATEMENT.split(" ").map((w, i) => (
              <span key={i} className={`ab-stmt-word ${i >= STATEMENT_GOLD_FROM ? "is-gold" : ""}`}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ================= CTA + WIDE IMAGE ================= */}
      <section className="sv-cta-wrap">
        <svg className="sv-cta-line" viewBox="0 0 60 400" preserveAspectRatio="none" aria-hidden="true">
          <path d="M20 0 C20 80 50 110 30 180 C10 250 45 300 24 400" fill="none" strokeDasharray="900" />
        </svg>
        <div className="container sv-cta">
          <p className="sv-cta-title">Talk to the team that designs and builds it.</p>
          <p className="sv-cta-sub">One accountable team, from drawings to keys.</p>
          <div className="sv-cta-actions">
            <a href="https://wa.me/97148209000" target="_blank" rel="noopener noreferrer" className="sv-btn-dark">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" />
              </svg>
              WhatsApp
            </a>
            <Link href="/contact" className="sv-btn-outline">
              Start a conversation <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="ab-wide sv-wide">
          <div className="ab-wide-frame">
            <Img
              className="ab-wide-img"
              src={WIDE_IMAGE}
              alt="Open-plan dining and kitchen by RAK Interiors"
              loading="lazy"
              sizes="(max-width: 760px) 250vw, (max-aspect-ratio: 3/2) 190vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* ================= SIX STAGES ================= */}
      <section className="sv-stages" aria-labelledby="sv-stages-title">
        <div className="sv-stages-panel">
          <div className="sv-stages-pin">
            <div className="container sv-stages-head">
              <div>
                <span className="ab-eyebrow ab-eyebrow--gold">
                  <span className="ab-dash" aria-hidden="true" />
                  How a project runs
                </span>
                <h2 id="sv-stages-title" className="sv-stages-title">
                  {splitWords("Six stages, one")}
                  <br />
                  {splitWords("accountable partner.")}
                </h2>
              </div>
              <p className="sv-stages-lead">
                Nothing about a premium interior should be improvised. This is
                the sequence every RAK Interiors project follows, and what you
                receive at each point.
              </p>
            </div>

            <svg className="sv-stage-wave" viewBox="0 0 1600 60" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 40 C200 10 400 55 600 30 S1000 5 1200 35 S1500 50 1600 20" fill="none" strokeDasharray="1600" />
            </svg>

            <div className="sv-stage-viewport">
              <ol className="sv-stage-track">
                {STAGES.map((s, i) => (
                  <li key={s.title} className="sv-stage-card">
                    <span className="sv-stage-icon">
                      <StageIcon name={s.icon} />
                    </span>
                    <span className="sv-stage-num">Stage 0{i + 1}</span>
                    <h3 className="sv-stage-title">{s.title}</h3>
                    <p className="sv-stage-desc">{s.desc}</p>
                    <p className="sv-stage-tags">{s.tags.join(" · ")}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="sv-faq" aria-labelledby="sv-faq-title">
        <div className="container sv-faq-grid">
          <div>
            <span className="ab-eyebrow">
              <span className="ab-dash" aria-hidden="true" />
              Questions
            </span>
            <h2 id="sv-faq-title" className="ab-display sv-faq-title">
              {splitWords("Questions")}
              <br />
              {splitWords("about")}
              <br />
              {splitWords("our services.")}
            </h2>
          </div>

          <div className="sv-faq-list">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={`sv-faq-item ${open ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="sv-faq-q"
                    aria-expanded={open}
                    aria-controls={`sv-faq-${i}`}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    {f.q}
                    <span className="sv-faq-icon" aria-hidden="true" />
                  </button>
                  <div id={`sv-faq-${i}`} className="sv-faq-a" role="region">
                    <div>
                      <p>{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
