"use client";

import React, { useEffect, useRef, useState } from "react";
import Img from "@/components/Img";

const LUXURY_ITEMS = [
  {
    label: "15+ curated finish types",
    scene: 0,
    callout: "15+ FINISH TYPES",
    calloutPos: { top: "28%", left: "62%" },
  },
  {
    label: "1,000+ colour shades",
    scene: 1,
    callout: "1,000+ COLOUR SHADES",
    calloutPos: { top: "22%", left: "72%" },
  },
  {
    label: "German-machined precision",
    scene: 0,
    callout: "STATE-OF-THE-ART GERMAN MACHINERY",
    calloutPos: { top: "18%", left: "58%" },
  },
  {
    label: "Climate-tested materials",
    scene: 2,
    callout: "TESTED FOR REGIONAL CLIMATE",
    calloutPos: { top: "36%", left: "66%" },
  },
  {
    label: "Customised modular kitchens",
    scene: 2,
    callout: "ISLAND · L-SHAPE · U-SHAPE · GALLEY",
    calloutPos: { top: "48%", left: "74%" },
  },
  {
    label: "Bespoke wardrobes & storage",
    scene: 1,
    callout: "TAILORED TO YOUR LIFESTYLE",
    calloutPos: { top: "42%", left: "60%" },
  },
  {
    label: "Seamless 3D visualization",
    scene: 0,
    callout: "APPROVED 3D SKETCH REPLICATION",
    calloutPos: { top: "54%", left: "64%" },
  },
  {
    label: "45-day rapid execution",
    scene: 2,
    callout: "45–65 WORKING DAYS HANDOVER",
    calloutPos: { top: "30%", left: "70%" },
  },
  {
    label: "10-year product warranty",
    scene: 1,
    callout: "10 YEARS MANUFACTURING WARRANTY",
    calloutPos: { top: "62%", left: "62%" },
  },
  {
    label: "Lifetime service & support",
    scene: 0,
    callout: "500+ PROFESSIONALS DEDICATED",
    calloutPos: { top: "24%", left: "74%" },
  },
];

const SCENES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85",
];

export default function InvisibleLuxuryShowcase() {
  const trackRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showClosingQuote, setShowClosingQuote] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
      if (raw > 0.85) {
        setShowClosingQuote(true);
        setActiveIndex(LUXURY_ITEMS.length - 1);
      } else {
        setShowClosingQuote(false);
        const idx = Math.min(
          LUXURY_ITEMS.length - 1,
          Math.floor((raw / 0.85) * LUXURY_ITEMS.length)
        );
        setActiveIndex(idx);
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        update();
        rafId = null;
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const currentItem = LUXURY_ITEMS[activeIndex];

  return (
    <section
      ref={trackRef}
      className="nits-luxury-track"
      id="what-luxury-is"
      aria-label="What luxury actually is"
    >
      <div className="nits-luxury-sticky">
        {/* Background Crossfade Scenes */}
        {SCENES.map((src, idx) => (
          <Img
            key={src}
            src={src}
            loading="eager"
            alt="RAK Interiors interior design detail"
            className={`nits-luxury-bg ${
              currentItem.scene === idx ? "active" : ""
            }`}
          />
        ))}
        <div className="nits-luxury-scrim" aria-hidden="true" />

        {/* Interior Design Callout Annotation */}
        {!showClosingQuote && (
          <div
            className="nits-luxury-callout"
            style={{
              top: currentItem.calloutPos.top,
              left: currentItem.calloutPos.left,
            }}
          >
            <span className="nits-callout-dot" aria-hidden="true"></span>
            <span className="nits-callout-text">{currentItem.callout}</span>
          </div>
        )}

        {/* Left Overlay Content */}
        <div className="container nits-luxury-content">
          <div className="nits-luxury-left">
            <span className="nits-luxury-eyebrow">
              <span className="nits-eyebrow-dash nits-eyebrow-dash-gold" aria-hidden="true"></span>
              THE RAK DIFFERENCE
            </span>
            <h2 className="nits-luxury-headline">
              Tailored finishes, engineered for comfort and lasting beauty.
            </h2>
            <p className="nits-luxury-lead">
              With 15+ finish types, 1,000+ colour shades, and German-machined
              modular precision, every product is tested for regional climate
              durability and crafted around your dream.
            </p>

            {showClosingQuote ? (
              <p className="nits-luxury-closing">
                All you need to do is walk in with your belongings and feel at
                home—backed by our 10-year manufacturing product warranty and
                lifetime service support.
              </p>
            ) : (
              <ul className="nits-luxury-list">
                {LUXURY_ITEMS.map((item, idx) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      className={`nits-luxury-item-btn ${
                        idx === activeIndex ? "active" : ""
                      }`}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <span className="nits-luxury-bullet" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
