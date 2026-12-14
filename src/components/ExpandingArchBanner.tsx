"use client";

import React, { useEffect, useRef, useState } from "react";

export default function ExpandingArchBanner() {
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
        setProgress(1);
        return;
      }
      // Start expanding as it enters viewport, finish expanding when pinned
      const raw = (window.innerHeight * 0.65 - rect.top) / (scrollable + window.innerHeight * 0.45);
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

  // Ease out cubic for expansion
  const expandT = Math.min(1, progress / 0.72);
  const eased = 1 - Math.pow(1 - expandT, 3);

  // Fade to dark at the very end to transition into InvisibleLuxuryShowcase
  const fadeOutT = Math.max(0, Math.min(1, (progress - 0.78) / 0.22));

  const widthPct = 44 + eased * 56; // 44% -> 100%
  const heightVh = 52 + eased * 48; // 52vh -> 100vh
  const cornerRadius = Math.round((1 - eased) * 28); // rounded rectangle -> 0px

  return (
    <section ref={trackRef} className="nits-arch-expand-track" aria-label="Featured Space Reveal">
      <div className="nits-arch-expand-sticky">
        <div
          className="nits-arch-portal"
          style={{
            width: `${widthPct.toFixed(2)}%`,
            height: `${heightVh.toFixed(2)}vh`,
            borderRadius: `${cornerRadius}px`,
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
            alt="DIFC — advisory floor"
            className="nits-cover-img"
            style={{
              transform: `scale(${(1.08 - eased * 0.08).toFixed(3)})`,
            }}
          />
          <div
            className="nits-arch-portal-caption"
            style={{ opacity: expandT > 0.75 ? 1 : 0 }}
          >
            RAK Interiors · Beauty &amp; Comfort Since 2011
          </div>
          <div
            className="nits-arch-dark-veil"
            style={{ opacity: fadeOutT * 0.88 }}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
