"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* A small floor plan in gold line that draws itself as the section comes in */
function PlanSketch() {
  return (
    <svg
      className="nits-plan-sketch"
      viewBox="0 0 420 300"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g className="nits-plan-shell">
        {/* walls with the entrance gap */}
        <path d="M40 40H250M290 40H380V260H40V40" />
        <path d="M48 48H250M290 48H372V252H48V48" className="is-faint" />
        {/* partition with a doorway */}
        <path d="M220 48V120M220 160V252" />
        <path d="M220 150H372" />
        {/* window on the left wall */}
        <path d="M36 110v70M44 110v70" className="is-faint" />
      </g>
      <g className="nits-plan-items">
        {/* doors */}
        <path d="M250 40v40" />
        <path d="M250 80a40 40 0 0 0 40-40" className="is-faint" />
        <path d="M220 120h32" />
        <path d="M252 120a32 32 0 0 1-32 32" className="is-faint" />
        {/* living: sofa and coffee table */}
        <path d="M74 196h112v36H74zM74 206h112" />
        <path d="M104 132h52v32h-52z" className="is-faint" />
        {/* bedroom: bed and pillows */}
        <path d="M282 64h72v72h-72zM282 84h72" />
        <path d="M290 70h24v9h-24zM322 70h24v9h-24z" className="is-faint" />
        {/* dining: round table and chairs */}
        <path d="M274 202a22 22 0 1 0 44 0a22 22 0 1 0-44 0" />
        <path
          d="M290 170h12M290 234h12M246 196v12M346 196v12"
          className="is-faint"
        />
      </g>
      {/* dimension line */}
      <path className="nits-plan-dim" d="M40 282H380M40 276v12M380 276v12" />
    </svg>
  );
}

const BRIEF_STEPS = [
  "SPACE",
  "PROPERTY",
  "SCOPE",
  "SIZE",
  "SITE",
  "NOTES",
  "YOU",
] as const;

export default function ProjectBriefWizard({
  headless = false,
}: {
  /** Skip the built-in heading when the page supplies its own */
  headless?: boolean;
}) {
  const [step, setStep] = useState(0);
  const [spaceKind, setSpaceKind] = useState<"home" | "commercial">("home");
  const [propertyType, setPropertyType] = useState("Villa Interiors");
  const [scope, setScope] = useState("Turnkey Interior Solutions");
  const [areaSize, setAreaSize] = useState("3,000 – 6,000 sq.ft");
  const [emirate, setEmirate] = useState("Dubai");
  const [notes, setNotes] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const head = headRef.current;
    if (!head) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const paths = gsap.utils.toArray<SVGPathElement>(
          ".nits-plan-sketch path",
        );
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: head,
              start: "top 85%",
              end: "bottom 35%",
              scrub: 1,
            },
          })
          .to(".nits-plan-shell path", {
            strokeDashoffset: 0,
            ease: "none",
            stagger: 0.15,
            duration: 1,
          })
          .to(".nits-plan-items path", {
            strokeDashoffset: 0,
            ease: "none",
            stagger: 0.1,
            duration: 1,
          })
          .to(".nits-plan-dim", {
            strokeDashoffset: 0,
            ease: "none",
            duration: 0.6,
          });
      });
    }, head);
    return () => ctx.revert();
  }, []);

  const propertyOptions =
    spaceKind === "home"
      ? [
          "Villa Interiors",
          "Apartment Interiors",
          "Penthouse Interiors",
          "Townhouse Interiors",
          "Full Home Interiors",
        ]
      : [
          "Office Interiors",
          "Retail Interiors",
          "Restaurant Interiors",
          "Hotel Interiors",
          "Salon & Beauty Interiors",
          "Corporate Interiors",
        ];

  const handleNext = () => {
    if (step < BRIEF_STEPS.length - 1) {
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep((s) => s - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.name.trim() || !contact.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="nits-brief-section" id="consultation">
      <div className="container nits-doors-container">
        {/* Top Heading */}
        {!headless && (
          <div className="nits-brief-head" ref={headRef}>
            <div className="nits-brief-head-text">
              <span className="nits-luxury-eyebrow">
                <span
                  className="nits-eyebrow-dash nits-eyebrow-dash-gold"
                  aria-hidden="true"
                ></span>
                START A PROJECT
              </span>
              <h2 className="nits-brief-headline">
                Tell us More about <br />
                <span className="nits-philosophy-gold">Your Space.</span>
              </h2>
              <p className="nits-brief-sub">
                A few details let us come back with something considered rather
                than generic. We reply to every enquiry from the design team,
                not a call centre.
              </p>
            </div>
            <PlanSketch />
          </div>
        )}

        {/* Interactive 7-Step Wizard */}
        <div className="nits-wizard-layout">
          {/* Left Progress Sidebar */}
          <aside className="nits-wizard-sidebar" aria-label="Brief Progress">
            <span className="nits-wizard-sidebar-title">YOUR BRIEF</span>
            <ul className="nits-wizard-steps">
              {BRIEF_STEPS.map((label, idx) => (
                <li
                  key={label}
                  className={`nits-wizard-step-item ${
                    idx === step ? "active" : idx < step ? "done" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => !submitted && setStep(idx)}
                    className="nits-wizard-step-btn"
                  >
                    <span className="nits-wizard-step-dot" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Right Question Card */}
          <div className="nits-wizard-panel">
            {submitted ? (
              <div className="nits-wizard-received">
                <span className="nits-luxury-eyebrow">YOUR BRIEF</span>
                <h3 className="nits-luxury-headline">Received.</h3>
                <p className="nits-brief-sub">
                  Thank you, {contact.name}. Our UAE design team has received
                  your {propertyType.toLowerCase()} brief in {emirate} and will
                  respond within 24 hours.
                </p>
                <button
                  type="button"
                  className="nits-wizard-continue-btn"
                  onClick={() => {
                    setSubmitted(false);
                    setStep(0);
                  }}
                >
                  START ANOTHER BRIEF →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="nits-wizard-meta">
                  <span>
                    Question {step + 1} of {BRIEF_STEPS.length}
                  </span>
                  <span className="nits-wizard-tag">{BRIEF_STEPS[step]}</span>
                </div>

                {step === 0 && (
                  <div className="nits-wizard-body">
                    <h3 className="nits-wizard-question">
                      What are we designing?
                    </h3>
                    <div className="nits-wizard-cards">
                      <button
                        type="button"
                        className={`nits-wizard-card ${
                          spaceKind === "home" ? "active" : ""
                        }`}
                        onClick={() => {
                          setSpaceKind("home");
                          setPropertyType("Villa Interiors");
                        }}
                      >
                        <strong>A home</strong>
                        <span>Apartment, townhouse, villa or penthouse</span>
                      </button>
                      <button
                        type="button"
                        className={`nits-wizard-card ${
                          spaceKind === "commercial" ? "active" : ""
                        }`}
                        onClick={() => {
                          setSpaceKind("commercial");
                          setPropertyType("Office Interiors");
                        }}
                      >
                        <strong>A commercial space</strong>
                        <span>Office, retail, restaurant, hotel or salon</span>
                      </button>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="nits-wizard-body">
                    <h3 className="nits-wizard-question">
                      What is the configuration of your space?
                    </h3>
                    <div className="nits-wizard-cards">
                      {propertyOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`nits-wizard-card ${
                            propertyType === opt ? "active" : ""
                          }`}
                          onClick={() => setPropertyType(opt)}
                        >
                          <strong>{opt}</strong>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="nits-wizard-body">
                    <h3 className="nits-wizard-question">
                      Which service scope do you need?
                    </h3>
                    <div className="nits-wizard-cards">
                      {[
                        "Interior Design",
                        "Turnkey Interior Solutions",
                        "Fit-Out & Execution",
                        "Renovation",
                      ].map((item) => (
                        <button
                          key={item}
                          type="button"
                          className={`nits-wizard-card ${
                            scope === item ? "active" : ""
                          }`}
                          onClick={() => setScope(item)}
                        >
                          <strong>{item}</strong>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="nits-wizard-body">
                    <h3 className="nits-wizard-question">
                      What is the approximate area?
                    </h3>
                    <div className="nits-wizard-cards">
                      {[
                        "Under 3,000 sq.ft",
                        "3,000 – 6,000 sq.ft",
                        "6,000 – 12,000 sq.ft",
                        "12,000+ sq.ft Estate",
                      ].map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          className={`nits-wizard-card ${
                            areaSize === sz ? "active" : ""
                          }`}
                          onClick={() => setAreaSize(sz)}
                        >
                          <strong>{sz}</strong>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="nits-wizard-body">
                    <h3 className="nits-wizard-question">
                      Where in the UAE is the site located?
                    </h3>
                    <div className="nits-wizard-cards">
                      {[
                        "Dubai",
                        "Abu Dhabi",
                        "Ras Al Khaimah",
                        "Other Emirates",
                      ].map((loc) => (
                        <button
                          key={loc}
                          type="button"
                          className={`nits-wizard-card ${
                            emirate === loc ? "active" : ""
                          }`}
                          onClick={() => setEmirate(loc)}
                        >
                          <strong>{loc}</strong>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="nits-wizard-body">
                    <h3 className="nits-wizard-question">
                      Any project notes or target timeline?
                    </h3>
                    <textarea
                      className="nits-wizard-input"
                      rows={4}
                      placeholder="Share floor plan status, target handover date, or key priorities..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                )}

                {step === 6 && (
                  <div className="nits-wizard-body">
                    <h3 className="nits-wizard-question">
                      How should our design team reach you?
                    </h3>
                    <div className="nits-wizard-fields">
                      <input
                        type="text"
                        className="nits-wizard-input"
                        placeholder="Full name *"
                        value={contact.name}
                        onChange={(e) =>
                          setContact({ ...contact, name: e.target.value })
                        }
                        required
                      />
                      <input
                        type="email"
                        className="nits-wizard-input"
                        placeholder="Email address *"
                        value={contact.email}
                        onChange={(e) =>
                          setContact({ ...contact, email: e.target.value })
                        }
                        required
                      />
                      <input
                        type="tel"
                        className="nits-wizard-input"
                        placeholder="Phone / WhatsApp (+971 ...)"
                        value={contact.phone}
                        onChange={(e) =>
                          setContact({ ...contact, phone: e.target.value })
                        }
                      />
                    </div>
                  </div>
                )}

                <div className="nits-wizard-footer">
                  <div>
                    {step > 0 && (
                      <button
                        type="button"
                        className="nits-wizard-back-btn"
                        onClick={handleBack}
                      >
                        ← BACK
                      </button>
                    )}
                  </div>
                  {step < BRIEF_STEPS.length - 1 ? (
                    <button
                      type="button"
                      className="nits-wizard-continue-btn"
                      onClick={handleNext}
                    >
                      CONTINUE →
                    </button>
                  ) : (
                    <button type="submit" className="nits-wizard-continue-btn">
                      GET A QUOTE →
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Direct Studio Contact Bar */}
        <div className="nits-direct-bar">
          <p className="nits-direct-intro">
            Prefer to talk it through? Call or message the studio directly — we
            are happy to look at drawings, photographs or a floor plan before
            you commit to anything.
          </p>
          <div className="nits-direct-row">
            <div className="nits-direct-col">
              <span className="nits-direct-label">TELEPHONE</span>
              <span className="nits-direct-val">+971 4 820 9000</span>
            </div>
            <div className="nits-direct-col">
              <span className="nits-direct-label">EMAIL</span>
              <span className="nits-direct-val">
                inquiries@rakinteriors.com
              </span>
            </div>
            <div className="nits-direct-col">
              <span className="nits-direct-label">STUDIO</span>
              <span className="nits-direct-val">
                Building 04, Design District (d3), Dubai, UAE
              </span>
            </div>
          </div>
          <div className="nits-direct-row nits-direct-row--rak">
            <div className="nits-direct-col">
              <span className="nits-direct-label">RAS AL KHAIMAH</span>
              <span className="nits-direct-val">
                Post Box No. 16111, Ras Al Khaimah, UAE
              </span>
            </div>
            <div className="nits-direct-col">
              <span className="nits-direct-label">TELEPHONE</span>
              <a className="nits-direct-val" href="tel:+971501308243">
                +971 50 130 8243
              </a>
            </div>
            <div className="nits-direct-col">
              <span className="nits-direct-label">EMAIL</span>
              <a
                className="nits-direct-val"
                href="mailto:marketing@rakinteriors.com"
              >
                marketing@rakinteriors.com
              </a>
            </div>
          </div>
          <div className="nits-direct-actions">
            <a
              href="https://wa.me/97148209000"
              target="_blank"
              rel="noopener noreferrer"
              className="nits-whatsapp-btn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z" />
                <path d="M9 9.5c.3 1.8 2.2 3.8 4.5 4.5l1.2-1.2 1.8.8" />
              </svg>
              MESSAGE ON WHATSAPP <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
