"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INTERIORS_CATEGORIES } from "@/data/sitemap";

gsap.registerPlugin(ScrollTrigger);

const P = "/images/portfolio";
const HERO_IMAGE = `${P}/Renjish_Antony/NOV_3064.webp`;
const WIDE_IMAGE = `${P}/Renjish_Antony/NOV_3034.webp`;

/* Imagery and short labels for the two divisions, in INTERIORS_CATEGORIES order */
const DIVISION_MEDIA = [
  {
    eyebrow: "Homes",
    image: `${P}/Renjish_Antony/NOV_3079.webp`,
    alt: "Warm living room with a stone feature wall by RAK Interiors",
  },
  {
    eyebrow: "Workplaces & hospitality",
    image: "/images/craft-inset.jpg",
    alt: "Lit display joinery made in the RAK Interiors workshop",
  },
];

const STATEMENT =
  "A villa and a flagship store ask different questions. The answers come from the same studio, the same workshop and the same team.";
const STATEMENT_GOLD_FROM = 9;

const HERO_WORDS = ["Spaces", "shaped", "around", "how", "you", "live", "and", "work."];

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

export default function InteriorsExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [tab, setTab] = useState(0);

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

        /* ---------- 1. HERO ---------- */
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(".ab-hero-img", { scale: 1.18, duration: 2.2, ease: "power2.out" }, 0)
          .from(
            ".ab-hero .ab-eyebrow, .ab-hero-kicker",
            { y: 20, opacity: 0, duration: 1, stagger: 0.1 },
            0.3
          )
          .to(".ab-hero .ab-word-inner", { yPercent: 0, y: 0, duration: 1.3, stagger: 0.09 }, 0.45)
          .from(
            ".ab-hero-desc, .ab-hero-actions",
            { y: 24, opacity: 0, duration: 1, stagger: 0.12 },
            1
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

        /* ---------- 2. DIVISIONS ---------- */
        gsap.utils.toArray<HTMLElement>(".in-division").forEach((div, i) => {
          const media = div.querySelector(".in-division-media");
          const fromLeft = i % 2 === 0;
          gsap.fromTo(
            media,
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
            }
          );
          gsap.fromTo(
            div.querySelector(".in-division-img"),
            { scale: 1.2, yPercent: -6 },
            {
              scale: 1.04,
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: div, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
          gsap.from(
            div.querySelectorAll(
              ".in-division-num, .in-division-eyebrow, .in-division-title, .in-division-desc, .in-chip, .in-division-link"
            ),
            {
              y: 30,
              opacity: 0,
              duration: 0.9,
              stagger: 0.06,
              ease: "power3.out",
              scrollTrigger: { trigger: div, start: "top 70%" },
            }
          );
        });

        /* ---------- 3. STATEMENT (pinned word reveal) ---------- */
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
          .to(".ab-stmt-word", { color: "#2B2621", stagger: 0.12, ease: "none", duration: 0.5 });
        gsap.from(".ab-statement .ab-eyebrow, .ab-stmt-text", {
          y: 40,
          opacity: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".ab-statement", start: "top 75%" },
        });

        /* ---------- 4. TYPES ---------- */
        gsap.from(".in-tabs", {
          y: 24,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".in-types", start: "top 70%" },
        });

        /* ---------- 5. WIDE IMAGE ---------- */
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
            scrollTrigger: { trigger: ".ab-wide", start: "top 90%", end: "top 10%", scrub: true },
          }
        );
        gsap.fromTo(
          ".ab-wide-img",
          { scale: 1.25, yPercent: -6 },
          {
            scale: 1,
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: ".ab-wide", start: "top bottom", end: "bottom top", scrub: true },
          }
        );
        gsap.from(".in-wide-caption > *", {
          y: 30,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".in-wide-caption", start: "top 85%" },
        });
      }
    );

    return () => mm.revert();
  }, []);

  // New rows fade in each time the tab changes
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rows = rootRef.current?.querySelectorAll(".in-type");
    if (!rows?.length) return;
    const tween = gsap.fromTo(
      rows,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" }
    );
    return () => {
      tween.kill();
    };
  }, [tab]);

  const activeCategory = INTERIORS_CATEGORIES[tab];

  return (
    <div ref={rootRef} className="ab-root">
      {/* ================= HERO ================= */}
      <section className="ab-hero" aria-labelledby="in-hero-title">
        <div className="ab-hero-card">
          <Image
            className="ab-hero-img"
            src={HERO_IMAGE}
            alt="Open living room and sculpted staircase by RAK Interiors"
            width={2400}
            height={1600}
            preload
            sizes="100vw"
          />
          <div className="ab-hero-scrim" aria-hidden="true" />

          <div className="container ab-hero-content">
            <span className="ab-eyebrow ab-eyebrow--light">
              <span className="ab-dash" aria-hidden="true" />
              Interiors
            </span>
            <h1 id="in-hero-title" className="ab-hero-title">
              <span className="ab-hero-kicker">
                Residential &amp; commercial interiors across the UAE
              </span>{" "}
              {HERO_WORDS.map((w, i) => (
                <React.Fragment key={i}>
                  <span className="ab-word">
                    <span className="ab-word-inner">{w}</span>
                  </span>{" "}
                </React.Fragment>
              ))}
            </h1>

            <div className="ab-hero-bottom">
              <p className="ab-hero-desc">
                Our interior divisions design for private homes, luxury estates,
                hospitality venues and corporate headquarters across the UAE.
              </p>
              <div className="ab-hero-actions">
                <Link href="/contact#site-visit" className="ab-btn-gold">
                  Book a site visit <span aria-hidden="true">→</span>
                </Link>
                <Link href="#divisions" className="ab-btn-text">
                  Explore interiors
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DIVISIONS ================= */}
      <section className="in-divisions" id="divisions" aria-labelledby="in-div-title">
        <div className="container">
          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            Our divisions
          </span>
          <h2 id="in-div-title" className="ab-display in-reveal in-div-heading">
            {splitWords("Two divisions,")}
            <br />
            {splitWords("one accountable team.")}
          </h2>

          <div className="in-division-list">
            {INTERIORS_CATEGORIES.map((cat, i) => {
              const media = DIVISION_MEDIA[i];
              return (
                <article
                  key={cat.title}
                  className={`in-division ${i % 2 ? "is-reversed" : ""}`}
                >
                  <div className="in-division-media">
                    <Image
                      className="in-division-img"
                      src={media.image}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 55vw"
                    />
                  </div>

                  <div className="in-division-body">
                    <span className="in-division-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="in-division-eyebrow">{media.eyebrow}</span>
                    <h3 className="in-division-title">{cat.title}</h3>
                    <p className="in-division-desc">{cat.description}</p>
                    <ul className="in-chips">
                      {cat.items.map((item) => (
                        <li key={item.slug}>
                          <Link className="in-chip" href={`${cat.href}#${item.slug}`}>
                            {item.label.replace(/ Interiors$/, "")}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link href={cat.href} className="in-division-link">
                      Explore {cat.title.toLowerCase()}
                      <span aria-hidden="true">→</span>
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
            One studio
          </span>
          <p className="ab-stmt-text">
            {STATEMENT.split(" ").map((w, i) => (
              <span
                key={i}
                className={`ab-stmt-word ${i >= STATEMENT_GOLD_FROM ? "is-gold" : ""}`}
              >
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ================= TYPES ================= */}
      <section className="in-types" aria-labelledby="in-types-title">
        <div className="container">
          <div className="in-types-head">
            <div>
              <span className="ab-eyebrow">
                <span className="ab-dash" aria-hidden="true" />
                What we design
              </span>
              <h2 id="in-types-title" className="ab-display in-reveal in-types-title">
                {splitWords("Every kind")}
                <br />
                {splitWords("of space.")}
              </h2>
            </div>

            <div className="in-tabs" role="tablist" aria-label="Interior divisions">
              {INTERIORS_CATEGORIES.map((cat, i) => (
                <button
                  key={cat.title}
                  type="button"
                  role="tab"
                  id={`in-tab-${i}`}
                  aria-selected={tab === i}
                  aria-controls="in-types-panel"
                  className={`in-tab ${tab === i ? "is-active" : ""}`}
                  onClick={() => setTab(i)}
                >
                  {cat.title.replace(/ Interiors$/, "")}
                  <span className="in-tab-count">{cat.items.length}</span>
                </button>
              ))}
              <span
                className="in-tab-indicator"
                style={{ transform: `translateX(${tab * 100}%)` }}
                aria-hidden="true"
              />
            </div>
          </div>

          <ul
            className="in-type-list"
            id="in-types-panel"
            role="tabpanel"
            aria-labelledby={`in-tab-${tab}`}
          >
            {activeCategory.items.map((item, i) => (
              <li key={item.slug} className="in-type">
                <Link href={`${activeCategory.href}#${item.slug}`} className="in-type-link">
                  <span className="in-type-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="in-type-name">{item.label}</span>
                  <span className="in-type-desc">{item.description}</span>
                  <span className="in-type-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= WIDE IMAGE ================= */}
      <section className="in-wide" aria-label="Featured interior">
        <div className="ab-wide">
          <div className="ab-wide-frame">
            <Image
              className="ab-wide-img"
              src={WIDE_IMAGE}
              alt="Long, light-filled living room with built-in shelving by RAK Interiors"
              fill
              sizes="100vw"
            />
          </div>
        </div>
        <div className="container in-wide-caption">
          <p className="in-wide-quote">
            Designed in our studio, made in our workshop and installed by our
            own team.
          </p>
          <Link href="/portfolio" className="in-division-link">
            See completed projects <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
