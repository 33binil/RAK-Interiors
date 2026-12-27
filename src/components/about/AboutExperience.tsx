"use client";

import React, { useEffect, useRef } from "react";
import Img from "@/components/Img";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_RAK_SECTIONS } from "@/data/sitemap";

gsap.registerPlugin(ScrollTrigger);

const HERO_WORDS = ["Interior", "design,", "craft", "&", "manufacturing."];

const STATEMENT =
  "A RAK interior is one where nothing feels accidental. Every material has a purpose, every joint is resolved, and the workshop that drew it is the workshop that builds it.";
/* Words from this index onward start in the soft gold tone */
const STATEMENT_GOLD_FROM = 10;

const MOSAIC = [
  {
    src: "/images/portfolio/gireesh_chandran/NOV_0204.webp",
    caption: "Joinery detail",
    speed: -40,
  },
  {
    src: "/images/portfolio/RKK_PILLAI/Artboard 3.webp",
    caption: "Living space",
    speed: 30,
  },
  {
    src: "/images/craft-inset.jpg",
    caption: "Display millwork",
    speed: -10,
  },
  {
    src: "/images/portfolio/Dr_Deepak/NOV_6410.webp",
    caption: "Lighting detail",
    speed: 50,
  },
];

const WIDE_IMAGE = "/images/portfolio/Renjish_Antony/NOV_3064.webp";

const INVISIBLE_LIST = [
  "Considered spatial planning",
  "Layered, concealed lighting",
  "Seamless built-in storage",
  "Clean, resolved detailing",
  "Material continuity",
  "In-house joinery tolerances",
  "Coordinated MEP engineering",
  "Acoustic & thermal comfort",
  "Hidden smart technology",
];

const STATS = [
  { value: 2011, suffix: "", title: "Founded in", desc: "A boutique practice grown into a full UAE atelier" },
  { value: 350, suffix: "+", title: "Bespoke spaces", desc: "Residential and commercial interiors delivered" },
  { value: 6, suffix: "", title: "Disciplines, one roof", desc: "Design, 3D, lighting, MEP, joinery & site" },
  { value: 1, suffix: "", title: "Accountable contract", desc: "Single-point turnkey delivery to handover" },
];

export default function AboutExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);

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
          // Reduced motion: everything stays in its final, readable state.
          gsap.set(root.querySelectorAll(".ab-stmt-word"), { color: "#2B2621" });
          return;
        }

        // Starting states (set from JS so the page is fully readable without it)
        gsap.set(root.querySelectorAll(".ab-word-inner"), { yPercent: 110, y: 0 });
        gsap.set(root.querySelectorAll(".ab-inv-item"), { opacity: 0.22 });
        root.querySelectorAll<HTMLElement>(".ab-stat-num").forEach((el) => {
          const target = Number(el.dataset.count ?? 0);
          el.textContent = `${target > 1900 ? target - 15 : 0}${el.dataset.suffix ?? ""}`;
        });

        /* ---------- 1. HERO ---------- */
        const heroIntro = gsap.timeline({ defaults: { ease: "power4.out" } });
        heroIntro
          .from(".ab-hero-img", { scale: 1.18, duration: 2.2, ease: "power2.out" }, 0)
          .from(".ab-hero .ab-eyebrow, .ab-hero-kicker", { y: 20, opacity: 0, duration: 1, stagger: 0.1 }, 0.3)
          .to(".ab-hero .ab-word-inner", { yPercent: 0, y: 0, duration: 1.3, stagger: 0.09 }, 0.45)
          .from(".ab-hero-desc, .ab-hero-actions", { y: 24, opacity: 0, duration: 1, stagger: 0.12 }, 1);

        // Hero card shrinks into a rounded, inset frame as you scroll away
        gsap.to(".ab-hero-card", {
          clipPath: desktop ? "inset(0% 7% 0% 7% round 32px)" : "inset(0% 6% 0% 6% round 22px)",
          ease: "none",
          scrollTrigger: {
            trigger: ".ab-hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(".ab-hero-img", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: ".ab-hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        // Pull the hero copy inward with the shrinking card so it never gets clipped
        const heroInset = () =>
          24 + window.innerWidth * (desktop ? 0.07 : 0.06);
        gsap.to(".ab-hero-content", {
          y: -60,
          opacity: 0.35,
          paddingLeft: heroInset,
          paddingRight: heroInset,
          ease: "none",
          scrollTrigger: {
            trigger: ".ab-hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        /* ---------- 2. WHO WE ARE ---------- */
        gsap.to(".ab-who .ab-word-inner", {
          yPercent: 0,
          y: 0,
          duration: 1.2,
          stagger: 0.06,
          ease: "power4.out",
          scrollTrigger: { trigger: ".ab-who-head", start: "top 80%" },
        });
        gsap.from(".ab-who .ab-eyebrow", {
          opacity: 0,
          x: -20,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".ab-who-head", start: "top 85%" },
        });
        gsap.utils.toArray<HTMLElement>(".ab-row").forEach((row) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: row, start: "top 85%" },
          });
          tl.fromTo(
            row.querySelector(".ab-row-rule"),
            { scaleX: 0 },
            { scaleX: 1, duration: 1.2, ease: "power3.inOut" }
          ).from(
            row.querySelectorAll(".ab-row-num, .ab-row-title, .ab-row-body > *"),
            { y: 28, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" },
            0.25
          );
        });

        /* ---------- 3. STATEMENT (pinned word reveal) ---------- */
        const words = gsap.utils.toArray<HTMLElement>(".ab-stmt-word");
        const stmtTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".ab-statement",
            start: "top top",
            end: "+=110%",
            pin: true,
            scrub: 0.6,
          },
        });
        stmtTl.to(words, {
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

        /* ---------- 4. GALLERY ---------- */
        gsap.fromTo(
          ".ab-gallery-line path",
          { strokeDashoffset: 1400 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".ab-gallery",
              start: "top 85%",
              end: "bottom 40%",
              scrub: true,
            },
          }
        );
        gsap.utils.toArray<HTMLElement>(".ab-mosaic-item").forEach((item, i) => {
          const speed = Number(item.dataset.speed ?? 0);
          gsap.from(item, {
            y: 80,
            opacity: 0,
            duration: 1.2,
            delay: i * 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: ".ab-mosaic", start: "top 85%" },
          });
          if (desktop) {
            gsap.to(item.querySelector(".ab-mosaic-frame"), {
              y: speed,
              ease: "none",
              scrollTrigger: {
                trigger: ".ab-mosaic",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          }
          gsap.fromTo(
            item.querySelector("img"),
            { scale: 1.2 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

        // Wide image opens from an inset rounded window to full bleed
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
          }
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
          }
        );

        /* ---------- 5. INVISIBLE (dark) ---------- */
        gsap.fromTo(
          ".ab-invisible-panel",
          {
            clipPath: desktop
              ? "inset(0px 16px 0px 16px round 20px)"
              : "inset(0px 8px 0px 8px round 14px)",
            y: 80,
          },
          {
            clipPath: "inset(0px 0px 0px 0px round 0px)",
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".ab-invisible",
              start: "top bottom",
              end: "top 15%",
              scrub: true,
            },
          }
        );
        gsap.to(".ab-invisible .ab-word-inner", {
          yPercent: 0,
          y: 0,
          duration: 1.2,
          stagger: 0.07,
          ease: "power4.out",
          scrollTrigger: { trigger: ".ab-inv-head", start: "top 80%" },
        });
        gsap.from(".ab-invisible .ab-eyebrow, .ab-inv-lead", {
          y: 24,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ".ab-inv-head", start: "top 80%" },
        });
        gsap.to(".ab-inv-item", {
          opacity: 1,
          stagger: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: ".ab-inv-list",
            start: "top 75%",
            end: "bottom 45%",
            scrub: true,
          },
        });
        gsap.from(".ab-inv-closing", {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".ab-inv-closing", start: "top 88%" },
        });

        /* ---------- 6. STATS (count up) ---------- */
        gsap.from(".ab-stats .ab-eyebrow, .ab-stat", {
          y: 30,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".ab-stats", start: "top 80%" },
        });
        root.querySelectorAll<HTMLElement>(".ab-stat-num").forEach((el) => {
          const target = Number(el.dataset.count ?? 0);
          const suffix = el.dataset.suffix ?? "";
          const isYear = target > 1900;
          const counter = { v: isYear ? target - 15 : 0 };
          gsap.to(counter, {
            v: target,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: { trigger: ".ab-stats", start: "top 80%" },
            onUpdate: () => {
              el.textContent = `${Math.round(counter.v)}${suffix}`;
            },
          });
        });
      }
    );

    // Images may change layout after loading; keep trigger positions accurate.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  const splitWords = (text: string, extraClass = "") =>
    text.split(" ").map((w, i) => (
      <React.Fragment key={i}>
        <span className={`ab-word ${extraClass}`}>
          <span className="ab-word-inner">{w}</span>
        </span>{" "}
      </React.Fragment>
    ));

  return (
    <div ref={rootRef} className="ab-root">
      {/* ================= HERO ================= */}
      <section className="ab-hero" aria-labelledby="ab-hero-title">
        <div className="ab-hero-card">
          <Img
            priority
            className="ab-hero-img"
            src="/images/about.webp"
            alt="Bespoke walnut display joinery by RAK Interiors"
            sizes="(max-width: 760px) 350vw, 100vw"
          />
          <div className="ab-hero-scrim" aria-hidden="true" />

          <div className="container ab-hero-content">
            <span className="ab-eyebrow ab-eyebrow--light">
              <span className="ab-dash" aria-hidden="true" />
              The studio
            </span>
            <h1 id="ab-hero-title" className="ab-hero-title">
              <span className="ab-hero-kicker">
                About RAK Interiors — interior design &amp; turnkey fit-out in the UAE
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
                Discover our story, design expertise, multidisciplinary team,
                in-house manufacturing, and why discerning UAE clients partner
                with RAK Interiors.
              </p>
              <div className="ab-hero-actions">
                <Link href="/contact#site-visit" className="ab-btn-gold">
                  Book a site visit <span aria-hidden="true">→</span>
                </Link>
                <Link href="/portfolio" className="ab-btn-text">
                  See the work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}
      <section className="ab-who" id="about-us">
        <div className="container">
          <div className="ab-who-head">
            <span className="ab-eyebrow">
              <span className="ab-dash" aria-hidden="true" />
              Who we are
            </span>
            <h2 className="ab-display">
              {splitWords("Interior design,")}
              <br />
              {splitWords("technical depth,")}
              <br />
              {splitWords("and a workshop of our own.")}
            </h2>
          </div>

          <div className="ab-rows">
            {ABOUT_RAK_SECTIONS.map((item, index) => (
              <article key={item.slug} id={item.slug} className="ab-row">
                <span className="ab-row-rule" aria-hidden="true" />
                <div className="ab-row-left">
                  <span className="ab-row-num">0{index + 1}</span>
                  <h3 className="ab-row-title">{item.title}</h3>
                </div>
                <div className="ab-row-body">
                  <p className="ab-row-sub">{item.subtitle}</p>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATEMENT ================= */}
      <section className="ab-statement">
        <div className="container ab-statement-inner">
          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            What we believe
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

      {/* ================= GALLERY ================= */}
      <section className="ab-gallery" aria-label="Studio gallery">
        <svg
          className="ab-gallery-line"
          viewBox="0 0 120 900"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M30 0 C30 120 60 160 40 260 C20 360 70 420 30 520 C0 600 60 700 34 900"
            fill="none"
            strokeDasharray="1400"
          />
        </svg>

        <div className="container ab-mosaic">
          {MOSAIC.map((m, i) => (
            <figure
              key={m.src}
              className={`ab-mosaic-item ab-mosaic-item--${i + 1}`}
              data-speed={m.speed}
            >
              <div className="ab-mosaic-frame">
                <div className="ab-mosaic-media">
                  <Img src={m.src} alt={m.caption} sizes="(max-width: 760px) 100vw, 40vw" />
                </div>
                <figcaption>{m.caption}</figcaption>
              </div>
            </figure>
          ))}
        </div>

        <div className="ab-wide">
          <div className="ab-wide-frame">
            <Img
              className="ab-wide-img"
              src={WIDE_IMAGE}
              alt="Warm timber-panelled living room by RAK Interiors"
              loading="lazy"
              sizes="(max-width: 760px) 250vw, (max-aspect-ratio: 3/2) 190vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* ================= INVISIBLE ================= */}
      <section className="ab-invisible" id="why-rak">
        <div className="ab-invisible-panel">
          <div className="container ab-inv-grid">
            <div className="ab-inv-head">
              <span className="ab-eyebrow ab-eyebrow--gold">
                <span className="ab-dash" aria-hidden="true" />
                What luxury actually is
              </span>
              <h2 className="ab-display ab-display--light">
                {splitWords("The most")}
                <br />
                {splitWords("expensive")}
                <br />
                {splitWords("thing in")}
                <br />
                {splitWords("the room")}
                <br />
                {splitWords("is usually")}{" "}
                <span className="ab-word ab-italic">
                  <span className="ab-word-inner">invisible.</span>
                </span>
              </h2>
              <p className="ab-inv-lead">
                Marble and brass are easy to buy. What is difficult — and what
                you feel every day — is proportion, light, and the quiet
                certainty that nothing in the space was left to chance.
              </p>
            </div>

            <ul className="ab-inv-list">
              {INVISIBLE_LIST.map((item) => (
                <li key={item} className="ab-inv-item">
                  <span className="ab-inv-dot" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="container">
            <p className="ab-inv-closing">
              Transparent budgeting, authority-compliant engineering, direct
              material sourcing and white-glove commissioning — so your space is
              delivered on schedule and beyond expectation.
            </p>
          </div>

          {/* ================= STATS ================= */}
          <div className="container ab-stats">
            <span className="ab-eyebrow ab-eyebrow--gold">
              <span className="ab-dash" aria-hidden="true" />
              The practice, in numbers
            </span>
            <div className="ab-stats-grid">
              {STATS.map((s) => (
                <div key={s.title} className="ab-stat">
                  <span
                    className="ab-stat-num"
                    data-count={s.value}
                    data-suffix={s.suffix}
                    data-value={`${s.value}${s.suffix}`}
                  >
                    {s.value}
                    {s.suffix}
                  </span>
                  <span className="ab-stat-title">{s.title}</span>
                  <span className="ab-stat-desc">{s.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
