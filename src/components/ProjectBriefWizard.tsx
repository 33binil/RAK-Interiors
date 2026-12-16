"use client";

import React, { useState } from "react";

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
          <div className="nits-brief-head">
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
              than generic. We reply to every enquiry from the design team, not
              a call centre.
            </p>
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
            <a
              href="https://wa.me/97148209000"
              target="_blank"
              rel="noopener noreferrer"
              className="nits-whatsapp-btn"
            >
              MESSAGE ON WHATSAPP →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
