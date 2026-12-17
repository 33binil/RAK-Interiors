"use client";

import React, { useEffect, useRef, useState } from "react";
import Img from "@/components/Img";
import Link from "next/link";

export interface FourWayItem {
  eyebrow: string;
  title: string;
  href: string;
  image: string;
}

interface FourWaysDoorsProps {
  items: FourWayItem[];
}

export default function FourWaysDoors({ items }: FourWaysDoorsProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollableDistance = el.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) {
        setScrollProgress(1);
        return;
      }

      // Progress 0 when sticky container pins at top, 1 when reaching the end of the track
      const raw = -rect.top / scrollableDistance;
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        updateProgress();
        rafId = null;
      });
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const totalDoors = items.length || 1;
  const slice = 1 / totalDoors;

  return (
    <section
      ref={trackRef}
      className="nits-four-ways-track"
      id="services"
    >
      <div className="nits-four-ways-sticky">
        <div className="container nits-doors-container">
          <div className="nits-section-head">
            <span className="nits-craft-eyebrow">
              <span className="nits-eyebrow-dash" aria-hidden="true"></span>
              WHAT WE DO
            </span>
            <h2 className="nits-doors-headline">
              Four ways <br />
              to work with us.
            </h2>
          </div>

          <div className="nits-four-grid">
            {items.map((card, index) => {
              // Strict sequential reveal: each door opens after the previous finishes
              const doorStart = index * slice;
              const localProgress = Math.max(
                0,
                Math.min(1, (scrollProgress - doorStart) / slice)
              );
              const eased = 1 - Math.pow(1 - localProgress, 3);
              const rotateY = -112 * eased;

              return (
                <Link key={card.title} href={card.href} className="nits-door-item">
                  <div className="nits-door-stage">
                    <div className="nits-door-reveal">
                      <Img
                        src={card.image}
                        sizes="(max-width: 768px) 100vw, 25vw"
                        alt={card.title}
                        className="nits-cover-img"
                        loading="lazy"
                      />
                    </div>

                    <div
                      className="nits-door-panel"
                      style={{
                        transform: `rotateY(${rotateY.toFixed(2)}deg)`,
                      }}
                      aria-hidden="true"
                    >
                      <div className="nits-door-inner-arch"></div>
                      <div className="nits-door-handle"></div>
                    </div>
                  </div>

                  <div className="nits-way-body">
                    <span className="nits-way-eyebrow">{card.eyebrow}</span>
                    <h3 className="nits-way-title">{card.title}</h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
