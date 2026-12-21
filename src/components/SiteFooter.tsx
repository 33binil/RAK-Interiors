"use client";

import React from "react";
import Link from "next/link";

export default function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="nits-dark-footer">
      <div className="container nits-doors-container">
        <div className="nits-footer-main">
          <div className="nits-footer-lead">
            <h3 className="nits-footer-headline">
              Tell us about the space. We will come back with a considered first
              response.
            </h3>
            <Link href="/contact#quote" className="nits-footer-cta">
              START A PROJECT <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="nits-footer-cols">
            <div className="nits-footer-col">
              <span className="nits-footer-label">Studio</span>
              <p>
                Building 04, Design District (d3), Dubai, United Arab Emirates
              </p>
            </div>
            <div className="nits-footer-col">
              <span className="nits-footer-label">Factory</span>
              <p>
                RAK Interiors Joinery Workshop, Al Quoz Industrial, Dubai, UAE
              </p>
            </div>
            <div className="nits-footer-col">
              <span className="nits-footer-label">Ras Al Khaimah</span>
              <ul>
                <li>Post Box No. 16111</li>
                <li>Ras Al Khaimah, UAE</li>
                <li>
                  <a href="tel:+971501308243">+971 50 130 8243</a>
                </li>
                <li>
                  <a href="mailto:marketing@rakinteriors.com">
                    marketing@rakinteriors.com
                  </a>
                </li>
              </ul>
            </div>
            <div className="nits-footer-col">
              <span className="nits-footer-label">Connect</span>
              <ul>
                <li>
                  <a href="tel:+97148209000">+971 4 820 9000</a>
                </li>
                <li>
                  <a
                    href="https://wa.me/97148209000"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="mailto:inquiries@rakinteriors.com">
                    inquiries@rakinteriors.com
                  </a>
                </li>
              </ul>
            </div>
            <div className="nits-footer-col">
              <span className="nits-footer-label">Explore</span>
              <ul>
                <li>
                  <Link href="/interiors">Interiors</Link>
                </li>
                <li>
                  <Link href="/services">Services</Link>
                </li>
                <li>
                  <Link href="/portfolio">Portfolio</Link>
                </li>
                <li>
                  <Link href="/about">About RAK</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="nits-footer-bottom">
          <div className="nits-footer-links">
            <Link href="/portfolio">PROJECTS</Link>
            <Link href="/about#our-manufacturing">FACTORY</Link>
            <Link href="/services">SERVICES</Link>
            <Link href="/blog">BLOG</Link>
            <Link href="/contact">CONTACT</Link>
          </div>

          <div className="nits-footer-meta">
            <span>© 2026 RAK INTERIORS UAE. ALL RIGHTS RESERVED.</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="nits-back-to-top"
            >
              BACK TO TOP ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
