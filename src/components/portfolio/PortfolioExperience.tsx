"use client";

import React, { startTransition, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioProject } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const PAGE_SIZE = 4;
const HERO_IMAGE = encodeURI("/images/portfolio/RKK_PILLAI/Artboard 4.webp");

const STATEMENT =
  "Every project on this page was designed, made and installed by our own team. Nothing was handed over to someone else.";
const STATEMENT_GOLD_FROM = 14;

interface Props {
  projects: PortfolioProject[];
}

export default function PortfolioExperience({ projects }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightbox, setLightbox] = useState<{ project: number; image: number } | null>(null);

  const visible = projects.slice(0, visibleCount);
  const hasMore = visibleCount < projects.length;

  /* Rail: one strong image from each project beyond the first batch */
  const railImages = projects
    .slice(0, 10)
    .map((p, i) => ({
      src: p.images[Math.min(p.images.length - 1, 2 + (i % 3))] ?? p.cover,
      caption: p.title,
      shape: i % 3 === 0 ? "portrait" : i % 3 === 1 ? "landscape" : "square",
      project: i,
    }));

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
        const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean };
        if (!motion) {
          gsap.set(root.querySelectorAll(".ab-stmt-word"), { color: "#2B2621" });
          return;
        }

        gsap.set(root.querySelectorAll(".ab-word-inner"), { yPercent: 110, y: 0 });

        /* Hero */
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(".ab-hero-img", { scale: 1.18, duration: 2.2, ease: "power2.out" }, 0)
          .from(".ab-hero .ab-eyebrow, .ab-hero-kicker", { y: 20, opacity: 0, duration: 1, stagger: 0.1 }, 0.3)
          .to(".ab-hero .ab-word-inner", { yPercent: 0, y: 0, duration: 1.3, stagger: 0.09 }, 0.45)
          .from(".ab-hero-desc, .ab-hero-actions", { y: 24, opacity: 0, duration: 1, stagger: 0.12 }, 1);

        const heroScroll = { trigger: ".ab-hero", start: "top top", end: "bottom top", scrub: true };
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

        /* Selected work heading + first batch of cards */
        gsap.from(".pf-work .ab-eyebrow", {
          opacity: 0,
          x: -20,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".pf-work", start: "top 80%", once: true },
        });
        gsap.to(".pf-work .ab-word-inner", {
          yPercent: 0,
          y: 0,
          duration: 1.2,
          stagger: 0.07,
          ease: "power4.out",
          scrollTrigger: { trigger: ".pf-work", start: "top 75%", once: true },
        });
        gsap.fromTo(
          ".pf-card.is-initial .pf-card-frame",
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            stagger: 0.1,
            ease: "power4.inOut",
            scrollTrigger: { trigger: ".pf-grid", start: "top 85%", once: true },
          }
        );
        gsap.from(".pf-card.is-initial .pf-card-body", {
          y: 24,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          delay: 0.4,
          ease: "power3.out",
          scrollTrigger: { trigger: ".pf-grid", start: "top 85%", once: true },
        });

        /* Statement */
        gsap
          .timeline({
            scrollTrigger: { trigger: ".pf-statement", start: "top top", end: "+=100%", pin: true, scrub: 0.6 },
          })
          .to(root.querySelectorAll(".pf-statement .ab-stmt-word"), {
            color: "#2B2621",
            stagger: 0.12,
            ease: "none",
            duration: 0.5,
          });
        gsap.from(".pf-statement .ab-eyebrow, .pf-statement .ab-stmt-text", {
          y: 40,
          opacity: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".pf-statement", start: "top 75%", once: true },
        });

        /* Dark rail drifts sideways while you scroll past */
        const rail = root.querySelector<HTMLElement>(".pf-rail-track");
        if (rail) {
          gsap.fromTo(
            rail,
            { x: () => (desktop ? window.innerWidth * 0.08 : 0) },
            {
              x: () => -(rail.scrollWidth - window.innerWidth) - (desktop ? window.innerWidth * 0.04 : 0),
              ease: "none",
              scrollTrigger: {
                trigger: ".pf-rail",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            }
          );
          gsap.utils.toArray<HTMLElement>(".pf-rail-item img").forEach((img, i) => {
            gsap.fromTo(
              img,
              { yPercent: i % 2 ? -6 : 6, scale: 1.15 },
              {
                yPercent: i % 2 ? 6 : -6,
                scale: 1.15,
                ease: "none",
                scrollTrigger: { trigger: ".pf-rail", start: "top bottom", end: "bottom top", scrub: true },
              }
            );
          });
        }
      }
    );

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  /* Page grows when more projects load: keep pinned sections and triggers in sync */
  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [visibleCount]);

  /* ---------- Lightbox ---------- */
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((lb) => {
        if (!lb) return lb;
        const total = projects[lb.project].images.length;
        return { ...lb, image: (lb.image + dir + total) % total };
      }),
    [projects]
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, closeLightbox, step]);

  const splitWords = (text: string) =>
    text.split(" ").map((w, i) => (
      <React.Fragment key={i}>
        <span className="ab-word">
          <span className="ab-word-inner">{w}</span>
        </span>{" "}
      </React.Fragment>
    ));

  const activeProject = lightbox ? projects[lightbox.project] : null;

  return (
    <div ref={rootRef} className="ab-root pf-root">
      {/* ================= HERO ================= */}
      <section className="ab-hero" aria-labelledby="pf-hero-title">
        <nav className="ab-breadcrumb container" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>Portfolio</span>
        </nav>

        <div className="ab-hero-card">
          <img className="ab-hero-img" src={HERO_IMAGE} alt="Lit display joinery and media wall by RAK Interiors" />
          <div className="ab-hero-scrim" aria-hidden="true" />
          <div className="container ab-hero-content">
            <span className="ab-eyebrow ab-eyebrow--light">
              <span className="ab-dash" aria-hidden="true" />
              Portfolio
            </span>
            <h1 id="pf-hero-title" className="ab-hero-title pf-hero-title">
              <span className="ab-hero-kicker">Interior design projects by RAK Interiors</span>{" "}
              {splitWords("Our curations,")}
              <br />
              {splitWords("brought to life.")}
            </h1>
            <div className="ab-hero-bottom">
              <p className="ab-hero-desc">
                Completed residences and commercial spaces — each one carried
                from the first layout study to the final walkthrough by the same
                team.
              </p>
              <div className="ab-hero-actions">
                <Link href="/contact#site-visit" className="ab-btn-gold">
                  Book a site visit <span aria-hidden="true">→</span>
                </Link>
                <a href="#selected-work" className="ab-btn-text">
                  See the work
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SELECTED WORK ================= */}
      <section className="pf-work" id="selected-work" aria-labelledby="pf-work-title">
        <div className="container">
          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            Selected work
          </span>
          <h2 id="pf-work-title" className="ab-display pf-work-title">
            {splitWords("Recently delivered.")}
          </h2>

          <ul className="pf-grid">
            {visible.map((p, i) => (
              <li
                key={p.slug}
                className={`pf-card ${i < PAGE_SIZE ? "is-initial" : "is-loaded"}`}
                style={i >= PAGE_SIZE ? { animationDelay: `${(i % PAGE_SIZE) * 90}ms` } : undefined}
              >
                <button
                  type="button"
                  className="pf-card-link"
                  onClick={() => setLightbox({ project: i, image: Math.max(0, p.images.indexOf(p.cover)) })}
                  aria-label={`View ${p.title} — ${p.images.length} photos`}
                >
                  <div className="pf-card-frame">
                    <Image
                      src={p.cover}
                      alt={p.title}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      loading={i < PAGE_SIZE ? "eager" : "lazy"}
                    />
                    <span className="pf-card-index">{String(i + 1).padStart(2, "0")}</span>
                    <span className="pf-card-view" aria-hidden="true">View</span>
                  </div>
                  <div className="pf-card-body">
                    <h3 className="pf-card-title">{p.title}</h3>
                    <p className="pf-card-meta">{p.meta}</p>
                    <span className="pf-card-cue" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none">
                        <path d="M1 8h13M9.5 3.5 14 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.1" />
                      </svg>
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>

          <div className="pf-more">
            <span className="pf-more-count">
              Showing {visible.length} of {projects.length} projects
            </span>
            <span className="pf-more-bar" aria-hidden="true">
              <span style={{ transform: `scaleX(${visible.length / Math.max(1, projects.length)})` }} />
            </span>
            {hasMore && (
              <button
                type="button"
                className="pf-more-btn"
                onClick={() =>
                  startTransition(() =>
                    setVisibleCount((c) => Math.min(c + PAGE_SIZE, projects.length))
                  )
                }
              >
                View more projects
                <span className="pf-more-plus" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ================= STATEMENT ================= */}
      <section className="ab-statement pf-statement">
        <div className="container ab-statement-inner">
          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            A note on the work
          </span>
          <p className="ab-stmt-text pf-stmt-text">
            {STATEMENT.split(" ").map((w, i) => (
              <span key={i} className={`ab-stmt-word ${i >= STATEMENT_GOLD_FROM ? "is-gold" : ""}`}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ================= DARK RAIL ================= */}
      <section className="pf-rail" aria-label="Project details">
        <ul className="pf-rail-track">
          {railImages.map((r, i) => (
            <li key={i} className={`pf-rail-item pf-rail-item--${r.shape}`}>
              <button
                type="button"
                className="pf-rail-link"
                onClick={() => setLightbox({ project: r.project, image: Math.max(0, projects[r.project].images.indexOf(r.src)) })}
                aria-label={`View ${r.caption}`}
              >
                <span className="pf-rail-frame">
                  <Image src={r.src} alt="" fill sizes="(max-width: 760px) 70vw, 26vw" />
                </span>
                <span className="pf-rail-caption">{r.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* ================= LIGHTBOX ================= */}
      {activeProject && lightbox && (
        <div
          className="pf-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} gallery`}
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className="pf-lb-top">
            <div>
              <p className="pf-lb-title">{activeProject.title}</p>
              <p className="pf-lb-count">
                {String(lightbox.image + 1).padStart(2, "0")} / {String(activeProject.images.length).padStart(2, "0")}
              </p>
            </div>
            <button type="button" className="pf-lb-close" onClick={closeLightbox} aria-label="Close gallery">
              <span aria-hidden="true" />
            </button>
          </div>

          <div className="pf-lb-stage">
            <button type="button" className="pf-lb-nav pf-lb-prev" onClick={() => step(-1)} aria-label="Previous photo">
              ←
            </button>
            <div className="pf-lb-figure" key={activeProject.images[lightbox.image]}>
              <Image
                className="pf-lb-img"
                src={activeProject.images[lightbox.image]}
                alt={`${activeProject.title} — photo ${lightbox.image + 1}`}
                fill
                sizes="100vw"
                loading="eager"
              />
            </div>
            <button type="button" className="pf-lb-nav pf-lb-next" onClick={() => step(1)} aria-label="Next photo">
              →
            </button>
          </div>

          <div className="pf-lb-thumbs">
            {activeProject.images.map((src, i) => (
              <button
                key={src}
                type="button"
                className={`pf-lb-thumb ${i === lightbox.image ? "is-active" : ""}`}
                onClick={() => setLightbox({ project: lightbox.project, image: i })}
                aria-label={`Photo ${i + 1}`}
              >
                <Image src={src} alt="" width={72} height={52} sizes="72px" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
