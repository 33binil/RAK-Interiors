"use client";

import React, { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    requestType: "Request a Consultation",
    projectType: "Residential Interiors",
    message: "",
  });
  const [formFeedback, setFormFeedback] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setFormFeedback({
        type: "error",
        message: "Please provide your full name and valid email address.",
      });
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormFeedback({
        type: "success",
        message: `Thank you, ${formData.name}. Your ${formData.requestType.toLowerCase()} request has been received by our UAE studio.`,
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        requestType: "Request a Consultation",
        projectType: "Residential Interiors",
        message: "",
      });
    }, 800);
  };

  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <section className="section page-hero-section">
          <div className="container">
            <span className="label-md section-badge">CONTACT // UAE STUDIO</span>
            <h1 className="headline-lg">Connect With RAK Interiors</h1>
            <p className="hero-description" style={{ marginTop: "16px" }}>
              Request a consultation, book a site visit, message us directly on
              WhatsApp, or request a tailored turnkey quote.
            </p>
          </div>
        </section>

        <section className="section consultation-section" id="quote" style={{ paddingTop: "48px" }}>
          <div className="container">
            <div className="consultation-card">
              <div className="consultation-content">
                <span className="label-md section-badge">DIRECT CHANNELS</span>
                <h2 className="headline-md">Request a Consultation or Site Visit</h2>
                <p className="consultation-text">
                  Our principal architects and project engineers serve Dubai,
                  Abu Dhabi, Ras Al Khaimah, and across the UAE.
                </p>

                <div className="studio-direct-details">
                  <div className="detail-row" id="consultation">
                    <span className="detail-label">REQUEST A CONSULTATION</span>
                    <span className="detail-val">
                      +971 4 820 9000 / inquiries@rakinteriors.com
                    </span>
                  </div>
                  <div className="detail-row" id="site-visit">
                    <span className="detail-label">BOOK A SITE VISIT</span>
                    <span className="detail-val">
                      On-site architectural survey across Dubai &amp; UAE
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">WHATSAPP US</span>
                    <a
                      href="https://wa.me/97148209000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Chat on WhatsApp (+971 4 820 9000) <span>→</span>
                    </a>
                  </div>
                  <div className="detail-row" id="location">
                    <span className="detail-label">LOCATION</span>
                    <span className="detail-val">
                      Building 04, Design District (d3), Dubai, UAE
                    </span>
                  </div>
                </div>
              </div>

              <div className="consultation-form-wrap">
                <form className="consultation-form" onSubmit={handleFormSubmit}>
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      className="form-input"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        className="form-input"
                        placeholder="name@domain.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-phone" className="form-label">
                        PHONE / WHATSAPP
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        className="form-input"
                        placeholder="+971 50 000 0000"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="request-type" className="form-label">
                        INQUIRY TYPE
                      </label>
                      <select
                        id="request-type"
                        className="form-input form-select"
                        value={formData.requestType}
                        onChange={(e) =>
                          setFormData({ ...formData, requestType: e.target.value })
                        }
                      >
                        <option value="Request a Consultation">
                          Request a Consultation
                        </option>
                        <option value="Book a Site Visit">
                          Book a Site Visit
                        </option>
                        <option value="Get a Quote">Get a Quote</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="project-scope" className="form-label">
                        INTERIOR CATEGORY
                      </label>
                      <select
                        id="project-scope"
                        className="form-input form-select"
                        value={formData.projectType}
                        onChange={(e) =>
                          setFormData({ ...formData, projectType: e.target.value })
                        }
                      >
                        <option value="Residential Interiors">
                          Residential Interiors
                        </option>
                        <option value="Commercial Interiors">
                          Commercial Interiors
                        </option>
                        <option value="Turnkey Fit-Out">
                          Turnkey Interior Solutions
                        </option>
                        <option value="Renovation">Renovation</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      PROJECT DETAILS &amp; LOCATION
                    </label>
                    <textarea
                      id="contact-message"
                      className="form-input form-textarea"
                      rows={4}
                      placeholder="Share your property type, UAE location, approximate area, and timeline..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-submit"
                    disabled={isSubmitting}
                  >
                    <span>
                      {isSubmitting ? "TRANSMITTING..." : "SUBMIT & GET A QUOTE"}
                    </span>
                  </button>

                  {formFeedback.type && (
                    <div
                      className={`form-feedback ${formFeedback.type}`}
                      style={{ display: "block" }}
                      aria-live="polite"
                    >
                      {formFeedback.message}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
