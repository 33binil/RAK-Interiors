"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export interface CurationCard {
  num: string;
  title: string;
  meta: string;
  image: string;
}

interface CurationsHorizontalTrackProps {
  works: CurationCard[];
}

export default function CurationsHorizontalTrack({
  works,
}: CurationsHorizontalTrackProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      const raw = -rect.top / scrollable;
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

  // Translate horizontal strip smoothly from 0% to -42% as user scrolls
  const translateX = -(progress * 42);

  return (
    <section
      ref={trackRef}
      className="nits-curations-track-section"
      id="portfolio"
    >
      <div className="nits-curations-sticky">
        <div className="container nits-doors-container">
          <div className="nits-section-head">
            <span className="nits-craft-eyebrow">
              <span
                className="nits-eyebrow-dash nits-eyebrow-dash-gold"
                aria-hidden="true"
              ></span>
              12,400+ HAPPY CUSTOMERS
            </span>
            <h2 className="nits-doors-headline">
              Spaces Crafted <br />
              Across Every Room
            </h2>
            <p className="nits-body-copy" style={{ maxWidth: "520px" }}>
              From modular kitchens and serene bedrooms to commercial workspaces
              — each project is replicated faithfully from approved 3D drawings
              to final key handover.
            </p>
          </div>
        </div>

        <div className="nits-curations-viewport">
          <div
            className="nits-curations-rail"
            style={{
              transform: `translate3d(${translateX.toFixed(2)}%, 0, 0)`,
            }}
          >
            {works.map((work) => (
              <Link
                key={work.num}
                href="/portfolio"
                className="nits-curation-slide"
              >
                <div className="nits-curation-media">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="nits-cover-img"
                    loading="lazy"
                  />
                  <span className="nits-curation-badge">{work.num}</span>
                </div>
                <div className="nits-curation-meta">
                  <h3 className="nits-curation-title">{work.title}</h3>
                  <span className="nits-curation-sub">{work.meta}</span>
                </div>
              </Link>
            ))}

            <Link href="/portfolio" className="nits-curation-circle-cta">
              <span>
                View the full <br />
                portfolio
              </span>
              <span className="nits-circle-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
