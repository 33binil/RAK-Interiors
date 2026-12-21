"use client";

import React, { useEffect, useState } from "react";
import { getLenis } from "@/lib/lenis";

type ConsultantModalProps = {
  onClose: () => void;
};

const EMPTY_FORM = { name: "", phone: "", email: "", place: "" };

export default function ConsultantModal({ onClose }: ConsultantModalProps) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const lenis = getLenis();
    lenis?.stop();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      lenis?.start();
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim() ||
      !formData.place.trim()
    )
      return;
    setSubmitted(true);
  };

  return (
    <div
      className="nits-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultant-modal-title"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="nits-modal">
        <button
          type="button"
          className="nits-modal-close"
          onClick={onClose}
          aria-label="Close consultation form"
        >
          <span aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="nits-modal-success">
            <span className="nits-modal-eyebrow">TALK TO CONSULTANT</span>
            <h3 id="consultant-modal-title" className="nits-modal-title">
              Thank You, {formData.name}.
            </h3>
            <p className="nits-modal-copy">
              Our design consultant will call you on {formData.phone} within 24
              hours to discuss your project in {formData.place}.
            </p>
            <button type="button" className="nits-modal-submit" onClick={onClose}>
              CLOSE →
            </button>
          </div>
        ) : (
          <>
            <span className="nits-modal-eyebrow">TALK TO CONSULTANT</span>
            <h3 id="consultant-modal-title" className="nits-modal-title">
              Let&apos;s Discuss <br />
              Your Space.
            </h3>
            <p className="nits-modal-copy">
              Share your details and our design consultant will call you back
              within 24 hours.
            </p>

            <form className="nits-modal-form" onSubmit={handleSubmit}>
              <label className="nits-modal-field">
                <span>Name</span>
                <input
                  type="text"
                  placeholder="Full name *"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </label>
              <label className="nits-modal-field">
                <span>Phone Number</span>
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp (+971 ...) *"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                />
              </label>
              <label className="nits-modal-field">
                <span>Mail</span>
                <input
                  type="email"
                  placeholder="Email address *"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </label>
              <label className="nits-modal-field">
                <span>Place</span>
                <input
                  type="text"
                  placeholder="Site location / Emirate *"
                  value={formData.place}
                  onChange={(e) =>
                    setFormData({ ...formData, place: e.target.value })
                  }
                  required
                />
              </label>
              <button type="submit" className="nits-modal-submit">
                TALK TO CONSULTANT →
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
