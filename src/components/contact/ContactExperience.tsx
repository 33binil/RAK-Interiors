"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectBriefWizard from "@/components/ProjectBriefWizard";

gsap.registerPlugin(ScrollTrigger);

const PHONE_LABEL = "+971 4 820 9000";
const PHONE_HREF = "tel:+97148209000";
const EMAIL = "inquiries@rakinteriors.com";
const WHATSAPP = "https://wa.me/97148209000";
const STUDIO_ADDRESS = "Building 04, Design District (d3), Dubai, UAE";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Dubai+Design+District+Building+4";

const STUDIO_IMAGE = "/images/portfolio/RKK_PILLAI/Artboard 4.webp";

const NEXT_STEPS = [
  {
    num: "01",
    title: "We reply",
    body: "A designer from our studio reads your brief and comes back to you personally. Drawings, photographs or a floor plan are welcome before you commit to anything.",
    tags: [],
  },
  {
    num: "02",
    title: "Consultation & site visit",
    body: "We start with the people, not the room: how you live or work, the budget, the timeline, then the real conditions of the site, measured on location.",
    tags: ["Requirements", "Budget", "Measurements", "Site conditions"],
  },
  {
    num: "03",
    title: "Design & proposal",
    body: "Concepts and layouts develop into one design direction, presented in 3D you can walk through, with a clear scope and quote before anything is made.",
    tags: ["Concepts", "Layouts", "3D visualisation", "Quote"],
  },
];

const QUOTE_ROWS = [
  {
    title: "A designer reads your brief",
    body: [
      "Every enquiry is read by a designer, not a sales desk. If something in the brief is unclear, we ask before we price it, so the figure you receive is built on what you actually want.",
    ],
  },
  {
    title: "A survey before a final price",
    body: [
      "Walls, ceilings, services and existing finishes change what a space costs. Our team visits and measures the site first, so the quote reflects the real conditions rather than assumptions.",
    ],
  },
  {
    title: "The design comes before the figure",
    body: [
      "Layouts, materials, joinery and lighting are agreed in drawings and 3D first. The quote then follows a design you have seen, which keeps the price and the result in step.",
    ],
  },
  {
    title: "What a RAK quote includes",
    body: [
      "Design, materials and finishes, manufacturing in our own workshop, installation and project management, itemised so you can see where each part of the budget goes.",
      "Nothing is handed over to a subcontractor you have never met: one team is accountable from the first drawing to the final handover.",
    ],
  },
];

const FAQS = [
  {
    q: "How quickly will you reply?",
    a: "As soon as we can. Every enquiry is read and answered personally by our design team, not a call centre.",
  },
  {
    q: "Can I send drawings or photographs first?",
    a: `Yes. Floor plans, photographs or reference images help us understand the space. Send them on WhatsApp or by email to ${EMAIL}.`,
  },
  {
    q: "What happens after I get in touch?",
    a: "We arrange a consultation, then a site visit to measure the space. From there we develop the design and present a clear scope and quote.",
  },
  {
    q: "Where is the studio?",
    a: `Our studio is at ${STUDIO_ADDRESS}. Get in touch before you come so a designer can walk you through materials and finishes.`,
  },
  {
    q: "Which areas do you cover?",
    a: "Dubai, Abu Dhabi, Ras Al Khaimah and projects across the wider UAE.",
  },
  {
    q: "Do you work on homes and commercial spaces?",
    a: "Both. Villas, apartments and penthouses, as well as offices, retail, restaurants, hotels and salons.",
  },
];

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

/* Minimal room elevation in fine gold line: the shell draws on load,
   the furnishings draw in as the page scrolls. */
function RoomSketch() {
  return (
    <svg
      className="ct-sketch"
      viewBox="0 0 600 500"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* room shell */}
      <g className="ct-sk-shell">
        <path d="M0 455H600" />
        <path d="M0 440H600" className="ct-sk-faint" />
        <path d="M40 30H560" className="ct-sk-faint" />
        <path d="M340 440V215a75 75 0 0 1 150 0V440" />
        <path d="M352 440V218a63 63 0 0 1 126 0V440" className="ct-sk-faint" />
        <path d="M415 155V440M352 300H478" className="ct-sk-faint" />
      </g>

      {/* furnishings, drawn on scroll */}
      <g className="ct-sk-items">
        {/* pendant lamp */}
        <path d="M200 30V118" />
        <path d="M172 150c0-20 12-32 28-32s28 12 28 32z" />
        {/* sofa */}
        <path d="M60 440V376a12 12 0 0 1 24 0v14H276v-14a12 12 0 0 1 24 0V440z" />
        <path d="M84 390v-44a14 14 0 0 1 14-14h164a14 14 0 0 1 14 14v44" />
        <path d="M180 334v56M84 412H276" className="ct-sk-faint" />
        <path d="M74 440v15M286 440v15" />
        {/* frame above the sofa */}
        <path
          d="M110 220h52v70h-52zM198 236h52v54h-52z"
          className="ct-sk-faint"
        />
        {/* rug */}
        <path d="M70 455l-26 34h312l-26-34" className="ct-sk-faint" />
        {/* plant */}
        <path d="M520 455l-6-38h44l-6 38z" />
        <path d="M536 417c-2-34-18-56-36-74M536 417c3-36 18-58 34-76M536 417V330" />
        <path
          d="M500 343c10 2 18 10 20 22M570 341c-10 4-16 12-17 24M536 330c-8 8-8 18 0 26"
          className="ct-sk-faint"
        />
        {/* side table and vase */}
        <path d="M310 455v-52h24v52M302 403h40" />
        <path
          d="M316 403c-4-10 2-20 6-26h0c4 6 10 16 6 26"
          className="ct-sk-faint"
        />
      </g>

      {/* light from the pendant */}
      <path className="ct-sk-light" d="M178 160l-40 150M222 160l40 150" />
    </svg>
  );
}

export default function ContactExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero title rises word by word
        gsap.set(".ct-title .ab-word-inner", { yPercent: 110, y: 0 });
        gsap.to(".ct-title .ab-word-inner", {
          yPercent: 0,
          y: 0,
          duration: 1.2,
          ease: "power4.out",
          stagger: 0.07,
          delay: 0.15,
        });
        gsap.from(".ct-enquiry .ab-eyebrow, .ct-kicker, .ct-lead, .ct-chip", {
          y: 24,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          delay: 0.45,
        });
        gsap.from(
          ".ct-enquiry .nits-wizard-layout, .ct-enquiry .nits-direct-bar",
          {
            y: 50,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: ".ct-enquiry .nits-wizard-layout",
              start: "top 90%",
              once: true,
            },
          },
        );

        // Room sketch: shell draws on load, furnishings follow the scroll
        const prep = (sel: string) =>
          gsap.utils.toArray<SVGPathElement>(sel).forEach((p) => {
            const len = p.getTotalLength();
            gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          });
        prep(".ct-sk-shell path");
        prep(".ct-sk-items path");
        gsap.set(".ct-sk-light", { opacity: 0 });
        gsap.to(".ct-sk-shell path", {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.inOut",
          stagger: 0.12,
          delay: 0.5,
        });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".ct-enquiry",
              start: "top 12%",
              end: "top -40%",
              scrub: 1,
            },
          })
          .to(".ct-sk-items path", {
            strokeDashoffset: 0,
            ease: "none",
            stagger: 0.12,
            duration: 1,
          })
          .to(".ct-sk-light", { opacity: 1, duration: 0.6 });

        // Section headings
        gsap.utils.toArray<HTMLElement>(".ct-reveal-title").forEach((title) => {
          const words = title.querySelectorAll(".ab-word-inner");
          gsap.set(words, { yPercent: 110, y: 0 });
          gsap.to(words, {
            yPercent: 0,
            y: 0,
            duration: 1.1,
            ease: "power4.out",
            stagger: 0.06,
            scrollTrigger: { trigger: title, start: "top 85%", once: true },
          });
        });

        // Next-step cards: rise in, then the number draws a gold rule
        // Explicit end values: the cards' CSS hover transition can leave a
        // half-reset transform behind, which a plain from() would keep.
        // The transition is switched off while GSAP drives the cards.
        gsap.fromTo(
          ".ct-step",
          { y: 70, opacity: 0, transition: "none" },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.14,
            clearProps: "transform,opacity,transition",
            scrollTrigger: { trigger: ".ct-steps", start: "top 82%", once: true },
          },
        );
        gsap.fromTo(
          ".ct-step-rule",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.4,
            ease: "power3.inOut",
            stagger: 0.14,
            delay: 0.3,
            scrollTrigger: { trigger: ".ct-steps", start: "top 82%", once: true },
          },
        );

        // Quote rows: the gold rule grows as each row scrolls through
        gsap.utils.toArray<HTMLElement>(".ct-qrow").forEach((row) => {
          gsap.from(row.querySelectorAll(".ct-qrow-title, .ct-qrow-body p"), {
            y: 36,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: row, start: "top 82%", once: true },
          });
          gsap.fromTo(
            row.querySelector(".ct-qrow-line"),
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top 90%",
                end: "top 45%",
                scrub: true,
              },
            },
          );
        });

        // Visit cards
        gsap.from(".ct-visit-card", {
          y: 60,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".ct-visit-grid",
            start: "top 85%",
            once: true,
          },
        });
        gsap.fromTo(
          ".ct-visit-img",
          { scale: 1.18 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".ct-visit-grid",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.from(".ct-faq .sv-faq-item", {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: ".ct-faq", start: "top 78%", once: true },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="ab-root ct-root" ref={rootRef}>
      <div className="container ct-crumbbar">
      </div>

      {/* ================= ENQUIRY (dark, lamplight) ================= */}
      <section className="ct-enquiry" id="quote">
        <div className="container ct-enquiry-head" id="site-visit">
          <div className="ct-enquiry-text">
            <span className="ab-eyebrow ab-eyebrow--gold">
              <span className="ab-dash" aria-hidden="true" />
              Start a project
            </span>
            <p className="ct-kicker">Contact RAK Interiors — Dubai studio</p>
            <h1 className="ab-display ab-display--light ct-title">
              {splitWords("Tell us about")} <br />
              {splitWords("the space.")}
            </h1>
            <p className="ct-lead">
              A few details let us come back with something considered rather
              than generic. Every enquiry is answered by our design team, not a
              call centre.
            </p>

            <div className="ct-chips">
              <a className="ct-chip" href={PHONE_HREF}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" />
                </svg>
                {PHONE_LABEL}
              </a>
              <a
                className="ct-chip"
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z" />
                  <path d="M9 9.5c.3 1.8 2.2 3.8 4.5 4.5l1.2-1.2 1.8.8" />
                </svg>
                WhatsApp
              </a>
              <a className="ct-chip" href={`mailto:${EMAIL}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3.5" y="5.5" width="17" height="13" rx="1" />
                  <path d="M4 6.5l8 6 8-6" />
                </svg>
                {EMAIL}
              </a>
            </div>
          </div>
          <RoomSketch />
        </div>

        <div className="ct-wizard">
          <ProjectBriefWizard headless />
        </div>
      </section>

      {/* ================= WHAT HAPPENS NEXT ================= */}
      <section className="ct-next" aria-labelledby="ct-next-title">
        <div className="container">
          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            After you send it
          </span>
          <h2
            id="ct-next-title"
            className="ab-display ct-reveal-title ct-next-title"
          >
            {splitWords("What happens")}
            <br />
            {splitWords("next.")}
          </h2>
          <p className="ct-next-lead">
            Every enquiry is answered by the design team, and every project then
            follows the same sequence. These are its first steps.
          </p>

          <ol className="ct-steps">
            {NEXT_STEPS.map((s) => (
              <li key={s.num} className="ct-step">
                <span className="ct-step-num">{s.num}</span>
                <span className="ct-step-rule" aria-hidden="true" />
                <h3 className="ct-step-title">{s.title}</h3>
                <p className="ct-step-body">{s.body}</p>
                {s.tags.length > 0 && (
                  <ul className="ct-step-tags">
                    {s.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= HOW A QUOTE IS PUT TOGETHER ================= */}
      <section className="ct-quote" aria-labelledby="ct-quote-title">
        <div className="container">
          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            How we quote
          </span>
          <h2
            id="ct-quote-title"
            className="ab-display ct-reveal-title ct-quote-title"
          >
            {splitWords("How a RAK quote")}
            <br />
            {splitWords("is put together.")}
          </h2>

          <div className="ct-qrows">
            {QUOTE_ROWS.map((r, i) => (
              <article key={r.title} className="ct-qrow">
                <span className="ct-qrow-line" aria-hidden="true" />
                <div className="ct-qrow-head">
                  <span className="ct-qrow-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="ct-qrow-title">{r.title}</h3>
                </div>
                <div className="ct-qrow-body">
                  {r.body.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VISIT ================= */}
      <section
        className="ct-visit"
        id="location"
        aria-labelledby="ct-visit-title"
      >
        <div className="container">
          <span className="ab-eyebrow">
            <span className="ab-dash" aria-hidden="true" />
            Visit the studio
          </span>
          <h2
            id="ct-visit-title"
            className="ab-display ct-reveal-title ct-visit-title"
          >
            {splitWords("Where to find us.")}
          </h2>

          <div className="ct-visit-grid">
            <article className="ct-visit-card ct-visit-card--studio">
              <div className="ct-visit-media">
                <Image
                  className="ct-visit-img"
                  src={STUDIO_IMAGE}
                  alt="Lit joinery and media wall designed by RAK Interiors"
                  fill
                  sizes="(max-width: 900px) 100vw, 60vw"
                />
              </div>
              <div className="ct-visit-body">
                <span className="ct-visit-pin" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 21s-6-5.6-6-11a6 6 0 1 1 12 0c0 5.4-6 11-6 11z" />
                    <circle cx="12" cy="10" r="2.2" />
                  </svg>
                </span>
                <span className="ct-visit-label">Studio</span>
                <h3 className="ct-visit-name">RAK Interiors, Dubai</h3>
                <p className="ct-visit-addr">{STUDIO_ADDRESS}</p>
                <div className="ct-visit-actions">
                  <a
                    className="ab-btn-gold"
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps <span aria-hidden="true">→</span>
                  </a>
                  <a className="ab-btn-text" href="#quote">
                    Book a visit
                  </a>
                </div>
              </div>
            </article>

            <article className="ct-visit-card ct-visit-card--areas">
              <span className="ct-visit-label">Areas we cover</span>
              <ul className="ct-areas">
                {["Dubai", "Abu Dhabi", "Ras Al Khaimah", "Across the UAE"].map(
                  (a, i) => (
                    <li key={a}>
                      <span className="ct-areas-num">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {a}
                    </li>
                  ),
                )}
              </ul>
              <p className="ct-areas-note">
                Site surveys and installation by our own team, wherever the
                project is.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="sv-faq ct-faq" aria-labelledby="ct-faq-title">
        <div className="container sv-faq-grid">
          <div>
            <span className="ab-eyebrow">
              <span className="ab-dash" aria-hidden="true" />
              Questions
            </span>
            <h2
              id="ct-faq-title"
              className="ab-display ct-reveal-title sv-faq-title"
            >
              {splitWords("Before you")}
              <br />
              {splitWords("get in touch.")}
            </h2>
          </div>

          <div className="sv-faq-list">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={f.q}
                  className={`sv-faq-item ${open ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="sv-faq-q"
                    aria-expanded={open}
                    aria-controls={`ct-faq-${i}`}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    {f.q}
                    <span className="sv-faq-icon" aria-hidden="true" />
                  </button>
                  <div id={`ct-faq-${i}`} className="sv-faq-a" role="region">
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
