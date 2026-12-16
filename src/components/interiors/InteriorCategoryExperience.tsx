"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INTERIORS_CATEGORIES } from "@/data/sitemap";

gsap.registerPlugin(ScrollTrigger);

export interface CategoryImage {
  src: string;
  alt: string;
}

export interface InteriorCategoryProps {
  /** Index into INTERIORS_CATEGORIES */
  categoryIndex: number;
  /** Photo for the hero card, or a line sketch when there is no photography yet */
  hero: Partial<CategoryImage> & {
    eyebrow: string;
    words: string[];
    sketch?: React.ReactNode;
  };
  /** One image per item slug */
  typeImages?: Record<string, CategoryImage>;
  /** Line sketch per item slug, used where there is no image */
  typeSketches?: Record<string, React.ReactNode>;
  typesHeading: [string, string];
  statement: string;
  statementGoldFrom: number;
  /** Closing image; without src only the caption and links are shown */
  wide: Partial<CategoryImage> & { caption: string };
}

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

export default function InteriorCategoryExperience({
  categoryIndex,
  hero,
  typeImages = {},
  typeSketches = {},
  typesHeading,
  statement,
  statementGoldFrom,
  wide,
}: InteriorCategoryProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const category = INTERIORS_CATEGORIES[categoryIndex];
  const other = INTERIORS_CATEGORIES.find((_, i) => i !== categoryIndex);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();

    // Line drawings draw themselves stroke by stroke
    const drawPaths = (targets: string | Element | null, duration = 1.6) => {
      const paths =
        typeof targets === "string"
          ? gsap.utils.toArray<SVGPathElement>(targets)
          : targets
            ? Array.from(targets.querySelectorAll<SVGPathElement>("path"))
            : [];
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      return gsap.to(paths, {
        strokeDashoffset: 0,
        duration,
        ease: "power2.inOut",
        stagger: duration / Math.max(paths.length, 1) / 1.5,
      });
    };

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
          gsap.set(root.querySelectorAll(".ab-stmt-word"), {
            color: "#2B2621",
          });
          return;
        }

        gsap.set(root.querySelectorAll(".ab-word-inner"), {
          yPercent: 110,
          y: 0,
        });

        /* ---------- Hero ---------- */
        const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
        if (root.querySelector(".ab-hero-img")) {
          heroTl.from(
            ".ab-hero-img",
            { scale: 1.18, duration: 2.2, ease: "power2.out" },
            0,
          );
        } else {
          heroTl.add(drawPaths(".ic-hero-sketch path", 2.4), 0.3);
        }
        heroTl
          .from(
            ".ab-hero .ab-eyebrow, .ab-hero-kicker",
            { y: 20, opacity: 0, duration: 1, stagger: 0.1 },
            0.3,
          )
          .to(
            ".ab-hero .ab-word-inner",
            { yPercent: 0, y: 0, duration: 1.3, stagger: 0.09 },
            0.45,
          )
          .from(
            ".ab-hero-desc, .ab-hero-actions",
            { y: 24, opacity: 0, duration: 1, stagger: 0.12 },
            1,
          );

        const heroScroll = {
          trigger: ".ab-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.to(".ab-hero-card", {
          clipPath: desktop
            ? "inset(0% 7% 0% 7% round 32px)"
            : "inset(0% 6% 0% 6% round 22px)",
          ease: "none",
          scrollTrigger: heroScroll,
        });
        if (root.querySelector(".ab-hero-img")) {
          gsap.to(".ab-hero-img", {
            yPercent: 12,
            ease: "none",
            scrollTrigger: heroScroll,
          });
        }
        const heroInset = () =>
          24 + window.innerWidth * (desktop ? 0.07 : 0.06);
        gsap.to(".ab-hero-content", {
          y: -60,
          opacity: 0.35,
          paddingLeft: heroInset,
          paddingRight: heroInset,
          ease: "none",
          scrollTrigger: { ...heroScroll, invalidateOnRefresh: true },
        });

        /* ---------- Section headings ---------- */
        gsap.utils.toArray<HTMLElement>(".in-reveal").forEach((title) => {
          gsap.to(title.querySelectorAll(".ab-word-inner"), {
            yPercent: 0,
            y: 0,
            duration: 1.2,
            stagger: 0.06,
            ease: "power4.out",
            scrollTrigger: { trigger: title, start: "top 85%" },
          });
        });

        /* ---------- Quick index chips ---------- */
        gsap.from(".ic-index .in-chip", {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: { trigger: ".ic-index", start: "top 85%" },
        });

        /* ---------- Type rows ---------- */
        gsap.utils.toArray<HTMLElement>(".in-division").forEach((div, i) => {
          const fromLeft = i % 2 === 0;
          gsap.fromTo(
            div.querySelector(".in-division-media"),
            {
              clipPath: fromLeft
                ? "inset(0% 100% 0% 0% round 18px)"
                : "inset(0% 0% 0% 100% round 18px)",
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 18px)",
              duration: 1.6,
              ease: "power4.inOut",
              scrollTrigger: { trigger: div, start: "top 78%" },
            },
          );
          const sketch = div.querySelector(".ic-sketch");
          if (sketch) {
            const draw = drawPaths(sketch, 2);
            draw.pause();
            ScrollTrigger.create({
              trigger: div,
              start: "top 70%",
              once: true,
              onEnter: () => draw.play(),
            });
          }
          const rowImg = div.querySelector(".in-division-img");
          if (rowImg)
            gsap.fromTo(
              rowImg,
              { scale: 1.2, yPercent: -6 },
              {
                scale: 1.04,
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: div,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          gsap.from(
            div.querySelectorAll(
              ".in-division-num, .in-division-eyebrow, .in-division-title, .in-division-desc, .in-division-link",
            ),
            {
              y: 30,
              opacity: 0,
              duration: 0.9,
              stagger: 0.07,
              ease: "power3.out",
              scrollTrigger: { trigger: div, start: "top 70%" },
            },
          );
        });

        /* ---------- Statement (pinned word reveal) ---------- */
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".ab-statement",
              start: "top top",
              end: "+=110%",
              pin: true,
              scrub: 0.6,
            },
          })
          .to(".ab-stmt-word", {
            color: "#2B2621",
            stagger: 0.12,
            ease: "none",
            duration: 0.5,
          });
        gsap.from(".ab-statement .ab-eyebrow, .ab-stmt-text", {
          y: 40,
          opacity: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".ab-statement", start: "top 75%" },
        });

        /* ---------- Wide image ---------- */
        if (root.querySelector(".ab-wide")) {
          gsap.fromTo(
            ".ab-wide-frame",
            {
              clipPath: desktop
                ? "inset(0% 18% 0% 18% round 18px)"
                : "inset(0% 6% 0% 6% round 14px)",
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "none",
              scrollTrigger: {
                trigger: ".ab-wide",
                start: "top 90%",
                end: "top 10%",
                scrub: true,
              },
            },
          );
          gsap.fromTo(
            ".ab-wide-img",
            { scale: 1.25, yPercent: -6 },
            {
              scale: 1,
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: ".ab-wide",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
        gsap.from(".in-wide-caption > *", {
          y: 30,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".in-wide-caption", start: "top 85%" },
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="ab-root">
      {/* ================= HERO ================= */}
      <section className="ab-hero" aria-labelledby="ic-hero-title">
        <div className="container">
          <nav className="ab-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/interiors">Interiors</Link>
            <span aria-hidden="true">/</span>
            <span>{category.title.replace(/ Interiors$/, "")}</span>
          </nav>
        </div>
        <div className="ab-hero-card">
          {hero.src ? (
            <Image
              className="ab-hero-img"
              src={hero.src}
              alt={hero.alt ?? ""}
              width={2400}
              height={1600}
              preload
              sizes="100vw"
            />
          ) : (
            <div className="ic-hero-sketch">{hero.sketch}</div>
          )}
          <div className="ab-hero-scrim" aria-hidden="true" />

          <div className="container ab-hero-content">
            <span className="ab-eyebrow ab-eyebrow--light">
              <span className="ab-dash" aria-hidden="true" />
              {hero.eyebrow}
            </span>
            <h1 id="ic-hero-title" className="ab-hero-title">
              <span className="ab-hero-kicker">
                {category.title} by RAK Interiors
              </span>{" "}
              {hero.words.map((w, i) => (
                <React.Fragment key={i}>
                  <span className="ab-word">
                    <span className="ab-word-inner">{w}</span>
                  </span>{" "}
                </React.Fragment>
              ))}
            </h1>

            <div className="ab-hero-bottom">
              <p className="ab-hero-desc">{category.description}</p>
              <div className="ab-hero-actions">
                <Link href="/contact#site-visit" className="ab-btn-gold">
                  Book a site visit <span aria-hidden="true">→</span>
                </Link>
                <Link href="#types" className="ab-btn-text">
                  What we design
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TYPES ================= */}
      <section
        className="in-divisions"
        id="types"
        aria-labelledby="ic-types-title"
      >
        <div className="container">
          <div className="ic-types-head">
            <div>
              <span className="ab-eyebrow">
                <span className="ab-dash" aria-hidden="true" />
                What we design
              </span>
              <h2
                id="ic-types-title"
                className="ab-display in-reveal in-div-heading"
              >
                {splitWords(typesHeading[0])}
                <br />
                {splitWords(typesHeading[1])}
              </h2>
            </div>
            <ul className="in-chips ic-index" aria-label="Jump to">
              {category.items.map((item) => (
                <li key={item.slug}>
                  <a className="in-chip" href={`#${item.slug}`}>
                    {item.label.replace(/ Interiors$/, "")}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="in-division-list">
            {category.items.map((item, i) => {
              const img = typeImages[item.slug];
              return (
                <article
                  key={item.slug}
                  id={item.slug}
                  className={`in-division ic-type ${i % 2 ? "is-reversed" : ""}`}
                >
                  <div className="in-division-media">
                    {img ? (
                      <Image
                        className="in-division-img"
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 900px) 100vw, 55vw"
                      />
                    ) : (
                      <div className="ic-sketch">{typeSketches[item.slug]}</div>
                    )}
                  </div>

                  <div className="in-division-body">
                    <span className="in-division-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="in-division-title">{item.label}</h3>
                    <p className="in-division-desc">{item.description}</p>
                    <Link href="/contact#quote" className="in-division-link">
                      Request a quote <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= STATEMENT ================= */}
      <section className="ab-statement">
        <div className="container ab-statement-inner">
          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            How we begin
          </span>
          <p className="ab-stmt-text">
            {statement.split(" ").map((w, i) => (
              <span
                key={i}
                className={`ab-stmt-word ${i >= statementGoldFrom ? "is-gold" : ""}`}
              >
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ================= WIDE IMAGE ================= */}
      <section
        className={`in-wide ${wide.src ? "" : "is-text-only"}`}
        aria-label="Featured interior"
      >
        {wide.src && (
          <div className="ab-wide">
            <div className="ab-wide-frame">
              <Image
                className="ab-wide-img"
                src={wide.src}
                alt={wide.alt ?? ""}
                fill
                sizes="100vw"
              />
            </div>
          </div>
        )}
        <div className="container in-wide-caption">
          <p className="in-wide-quote">{wide.caption}</p>
          <div className="ic-wide-links">
            <Link href="/portfolio" className="in-division-link">
              See completed projects <span aria-hidden="true">→</span>
            </Link>
            {other && (
              <Link href={other.href} className="in-division-link">
                {other.title} <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
