"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BLOG_POSTS } from "@/data/sitemap";

gsap.registerPlugin(ScrollTrigger);

const P = "/images/portfolio";

/* Cover image for each post, by slug */
const POST_IMAGES: Record<string, { src: string; alt: string }> = {
  "warm-minimalism-uae-villas": {
    src: `${P}/lakshmanan/img 14.webp`,
    alt: "Calm villa living space with stone floors and warm light",
  },
  "turnkey-fit-out-checklist": {
    src: `${P}/gireesh_chandran/NOV_0082.webp`,
    alt: "Completed fit-out with built-in joinery by RAK Interiors",
  },
  "layered-lighting-hospitality": {
    src: `${P}/Binsuraj/NOV_8710.webp`,
    alt: "Bedroom with concealed linear lighting and a backlit mirror",
  },
};
const FALLBACK_IMAGE = { src: `${P}/RKK_PILLAI/Artboard 4.webp`, alt: "" };

const ALL = "All";

const toTitle = (s: string) =>
  s
    .toLowerCase()
    .split(" ")
    .map((w) => (w === "&" ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");

function splitWords(text: string) {
  const words = text.split(" ");
  return words.map((w, i) => (
    <React.Fragment key={`${w}-${i}`}>
      <span className="ab-word">
        <span className="ab-word-inner">{w}</span>
      </span>
      {i < words.length - 1 ? " " : null}
    </React.Fragment>
  ));
}

export default function BlogExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState(ALL);

  const categories = [ALL, ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const posts = filter === ALL ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === filter);
  const [featured, ...rest] = posts;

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
        if (!motion) return;

        /* Hero */
        gsap.set(".bl-hero .ab-word-inner", { yPercent: 110, y: 0 });
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(".bl-hero .ab-breadcrumb, .bl-hero .ab-eyebrow", {
            y: 20,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
          })
          .to(".bl-hero .ab-word-inner", { yPercent: 0, y: 0, duration: 1.3, stagger: 0.08 }, 0.2)
          .from(
            ".bl-hero-desc, .bl-filter",
            { y: 24, opacity: 0, duration: 1, stagger: 0.08 },
            0.8
          );

        /* Closing panel opens out from an inset card */
        gsap.fromTo(
          ".bl-cta-panel",
          {
            clipPath: desktop
              ? "inset(0% 6% 0% 6% round 24px)"
              : "inset(0% 3% 0% 3% round 18px)",
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 18px)",
            ease: "none",
            scrollTrigger: { trigger: ".bl-cta", start: "top 95%", end: "top 35%", scrub: true },
          }
        );
        gsap.from(".bl-cta-panel > *", {
          y: 30,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".bl-cta", start: "top 70%" },
        });
      }
    );

    return () => mm.revert();
  }, []);

  /* Posts animate in on load and every time the filter changes */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const media = root.querySelector(".bl-feature-media");
      if (media) {
        gsap.fromTo(
          media,
          { clipPath: "inset(0% 0% 100% 0% round 18px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 18px)",
            duration: 1.5,
            ease: "power4.inOut",
            scrollTrigger: { trigger: media, start: "top 85%" },
          }
        );
        gsap.fromTo(
          ".bl-feature-img",
          { scale: 1.18 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: media, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
      gsap.from(".bl-feature-body > *", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".bl-feature", start: "top 75%" },
      });
      gsap.from(".bl-card", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".bl-grid", start: "top 85%" },
      });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [filter]);

  const coverFor = (slug: string) => POST_IMAGES[slug] ?? FALLBACK_IMAGE;

  return (
    <div ref={rootRef} className="ab-root">
      {/* ================= HERO ================= */}
      <section className="bl-hero" aria-labelledby="bl-hero-title">
        <div className="container">
          <nav className="ab-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Blog</span>
          </nav>

          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            Journal
          </span>
          <h1 id="bl-hero-title" className="ab-display bl-hero-title">
            {splitWords("Ideas from the studio")}{" "}
            <br />
            {splitWords("and the workshop.")}
          </h1>
          <p className="bl-hero-desc">
            Insights on residential interior architecture, turnkey UAE fit-out,
            lighting design and tactile materiality from our studio.
          </p>

          <div className="bl-filter" role="group" aria-label="Filter by topic">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`bl-filter-btn ${filter === c ? "is-active" : ""}`}
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
              >
                {c === ALL ? ALL : toTitle(c)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= POSTS ================= */}
      <section className="bl-posts" aria-label="Articles">
        <div className="container" key={filter}>
          {featured && (
            <article className="bl-feature">
              <div className="bl-feature-media">
                <Image
                  className="bl-feature-img"
                  src={coverFor(featured.slug).src}
                  alt={coverFor(featured.slug).alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 58vw"
                  loading="eager"
                />
              </div>
              <div className="bl-feature-body">
                <span className="bl-meta">
                  {toTitle(featured.category)} <span aria-hidden="true">·</span>{" "}
                  {toTitle(featured.date)}
                </span>
                <h2 className="bl-feature-title">{featured.title}</h2>
                <p className="bl-feature-excerpt">{featured.excerpt}</p>
                <Link href="/contact#quote" className="bl-link">
                  Discuss with our studio <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          )}

          {rest.length > 0 && (
            <div className="bl-grid">
              {rest.map((post, i) => (
                <article key={post.slug} className="bl-card">
                  <div className="bl-card-media">
                    <Image
                      src={coverFor(post.slug).src}
                      alt={coverFor(post.slug).alt}
                      fill
                      sizes="(max-width: 760px) 100vw, 45vw"
                    />
                    <span className="bl-card-num">{String(i + 2).padStart(2, "0")}</span>
                  </div>
                  <span className="bl-meta">
                    {toTitle(post.category)} <span aria-hidden="true">·</span>{" "}
                    {toTitle(post.date)}
                  </span>
                  <h3 className="bl-card-title">{post.title}</h3>
                  <p className="bl-card-excerpt">{post.excerpt}</p>
                  <Link href="/contact#quote" className="bl-link">
                    Discuss with our studio <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bl-cta" aria-labelledby="bl-cta-title">
        <div className="container">
          <div className="bl-cta-panel">
            <span className="ab-eyebrow ab-eyebrow--gold">
              <span className="ab-dash" aria-hidden="true" />
              Start a project
            </span>
            <h2 id="bl-cta-title" className="ab-display ab-display--light bl-cta-title">
              Planning a home or a workplace in the UAE?
            </h2>
            <p className="bl-cta-desc">
              Tell us about the space. Our design team will come back with a
              considered first response.
            </p>
            <div className="bl-cta-actions">
              <Link href="/contact#quote" className="ab-btn-gold">
                Start a project <span aria-hidden="true">→</span>
              </Link>
              <a
                href="https://wa.me/97148209000"
                target="_blank"
                rel="noopener noreferrer"
                className="ab-btn-text"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
