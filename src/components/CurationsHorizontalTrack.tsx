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
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  // How far the rail must travel, in px, for its last item to reach the
  // right edge with the same margin it starts with on the left
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const measure = () => {
      const viewport = viewportRef.current;
      const rail = railRef.current;
      if (!viewport || !rail) return;
      const inset = parseFloat(getComputedStyle(viewport).paddingLeft) || 0;
      const visible = viewport.clientWidth - inset * 2;
      // positions inside the rail (the rail's own transform cancels out)
      const railLeft = rail.getBoundingClientRect().left;
      const slides = rail.querySelectorAll<HTMLElement>(".nits-curation-slide");
      const lastSlide = slides[slides.length - 1];
      const cta = rail.querySelector<HTMLElement>(".nits-curation-circle-cta");
      if (!lastSlide) return;
      const slideBox = lastSlide.getBoundingClientRect();
      const slideLeft = slideBox.left - railLeft;
      let end = slideBox.right - railLeft;
      // Finish on the circle when it fits on screen beside the last card;
      // on a phone it does not, so finish with the last card in full view
      if (cta) {
        const ctaRight = cta.getBoundingClientRect().right - railLeft;
        if (ctaRight - slideLeft <= visible) end = ctaRight;
      }
      setTravel(Math.max(0, end - visible));
    };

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

    const onResize = () => {
      measure();
      onScroll();
    };

    // widths change as the images load and with the viewport
    const ro = new ResizeObserver(measure);
    if (railRef.current) ro.observe(railRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Slide the strip from its start to its last item as the user scrolls
  const translateX = -(progress * travel);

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

        <div className="nits-curations-viewport" ref={viewportRef}>
          <div
            className="nits-curations-rail"
            ref={railRef}
            style={{
              transform: `translate3d(${translateX.toFixed(1)}px, 0, 0)`,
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
