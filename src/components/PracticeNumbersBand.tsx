"use client";

import React, { useEffect, useRef, useState } from "react";
import Img from "@/components/Img";

interface PracticeNumbersBandProps {
  images: string[];
}

export default function PracticeNumbersBand({
  images,
}: PracticeNumbersBandProps) {
  const bandRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={bandRef} className="nits-dark-band">
      {/* Studio Gallery Strip */}
      <div className="container nits-gallery-grid">
        {images.map((src, idx) => (
          <div
            key={idx}
            className={`nits-gallery-cell ${visible ? "revealed" : ""}`}
            style={{ transitionDelay: `${idx * 90}ms` }}
          >
            <Img
              src={src}
              sizes="(max-width: 768px) 100vw, 25vw"
              alt={`RAK Interiors detail ${idx + 1}`}
              className="nits-cover-img"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* The Practice, In Numbers */}
      <div className="container nits-numbers-wrap">
        <span className="nits-luxury-eyebrow">
          <span
            className="nits-eyebrow-dash nits-eyebrow-dash-gold"
            aria-hidden="true"
          ></span>
          RAK INTERIORS IN NUMBERS
        </span>

        <div className="nits-numbers-grid">
          <div className="nits-number-item">
            <span className="nits-big-num">{visible ? "12,400+" : "0"}</span>
            <h3 className="nits-num-title">HAPPY CUSTOMERS</h3>
            <p className="nits-num-desc">
              Homes and commercial spaces delivered since 2011
            </p>
          </div>
          <div className="nits-number-item">
            <span className="nits-big-num">{visible ? "500+" : "0"}</span>
            <h3 className="nits-num-title">PROFESSIONALS</h3>
            <p className="nits-num-desc">
              Dedicated designers, engineers and factory specialists
            </p>
          </div>
          <div className="nits-number-item">
            <span className="nits-big-num">{visible ? "1,00,000" : "0"}</span>
            <h3 className="nits-num-title">SQ.FT MODULAR FACTORY</h3>
            <p className="nits-num-desc">
              Equipped with state-of-the-art German machinery
            </p>
          </div>
          <div className="nits-number-item">
            <span className="nits-big-num">{visible ? "10 YRS" : "0"}</span>
            <h3 className="nits-num-title">PRODUCT WARRANTY</h3>
            <p className="nits-num-desc">
              Backed by lifetime service &amp; 45-day key handover
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
