"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function WorkshopJoinerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.85 - rect.top) / (vh * 0.65);
      setProgress(Math.max(0, Math.min(1, raw)));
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

  const eased = 1 - Math.pow(1 - progress, 3);
  const slideOffset = (1 - eased) * 42;
  const insetLift = (1 - eased) * 28;

  return (
    <section
      ref={sectionRef}
      className="section nits-craft-section"
      id="about"
    >
      <div className="container nits-craft-grid">
        {/* Left: Animated Joinery Frame + Overlapping Inset */}
        <div className="nits-craft-media">
          <div className="nits-figure-main nits-workshop-frame">
            <img
              src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=1200&q=85"
              alt="Custom joinery crafted in our UAE workshop"
              className="nits-cover-img"
              style={{
                transform: `scale(${(1.08 - eased * 0.08).toFixed(3)})`,
              }}
              loading="lazy"
            />
            {/* Animated interior design joinery frame lines */}
            <div
              className="nits-joinery-guide-top"
              style={{
                transform: `scaleX(${eased.toFixed(3)})`,
              }}
              aria-hidden="true"
            />
            <div
              className="nits-joinery-guide-side"
              style={{
                transform: `translateX(${(-slideOffset).toFixed(1)}px)`,
                opacity: eased,
              }}
              aria-hidden="true"
            />
          </div>

          <div
            className="nits-figure-inset"
            style={{
              transform: `translateY(${insetLift.toFixed(1)}px)`,
              opacity: Math.min(1, eased * 1.2),
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=85"
              alt="In-house UAE workshop joinery assembly"
              className="nits-cover-img"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right: Typography & Horizontal-Rule Pillars */}
        <div className="nits-craft-content">
          <span className="nits-craft-eyebrow">
            <span className="nits-eyebrow-dash" aria-hidden="true"></span>
            1,00,000 SQ.FT MODULAR FACTORY
          </span>
          <h2 className="nits-craft-headline">
            Crafted in our <br />
            German-equipped <br />
            factory.
          </h2>
          <p className="nits-craft-lead">
            RAK Interiors operates a 1,00,000 sq.ft modular manufacturing
            facility equipped with state-of-the-art German machinery. Systematic
            production ensures every kitchen, wardrobe, and unit matches your
            approved 3D sketch.
          </p>

          <div className="nits-craft-pillars">
            <div className="nits-craft-pillar">
              <span className="nits-pillar-tick" aria-hidden="true"></span>
              <h3 className="nits-craft-pillar-title">
                15+ FINISHES &amp; 1,000+ SHADES
              </h3>
              <p className="nits-craft-pillar-copy">
                Every material is curated from our extensive collection and
                tested to suit regional climatic variations.
              </p>
            </div>
            <div className="nits-craft-pillar">
              <span className="nits-pillar-tick" aria-hidden="true"></span>
              <h3 className="nits-craft-pillar-title">
                DESIGN &amp; FACTORY HAND-IN-HAND
              </h3>
              <p className="nits-craft-pillar-copy">
                Our 500+ designers, engineers, and factory teams work together
                from 3D drawing to 45-day key handover.
              </p>
            </div>
          </div>

          <div className="nits-craft-cta">
            <Link href="/about#our-manufacturing" className="nits-outline-btn">
              EXPLORE OUR MANUFACTURING <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
