"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { INTERIORS_CATEGORIES } from "@/data/sitemap";
import Img from "@/components/Img";

export default function SiteHeader() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(!isHomePage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [interiorsDropdownOpen, setInteriorsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 50);
      if (isHomePage) {
        setIsVisible(y >= window.innerHeight * 0.75);
      } else {
        setIsVisible(true);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHomePage]);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setInteriorsDropdownOpen(false);
  };

  return (
    <header
      className={`site-header ${isScrolled ? "scrolled" : ""} ${
        isVisible ? "visible" : "hidden-at-top"
      }`}
      id="header"
    >
      <div className="nav-container">
        <Link href="/" className="brand-logo" aria-label="RAK Interiors UAE Homepage" onClick={closeMenus}>
          <Img
            priority
            sizes="96px"
            src="/images/rak-logo.png"
            alt="RAK Interiors"
            className="brand-logo-img"
          />
        </Link>

        <nav
          className={`main-nav ${mobileMenuOpen ? "mobile-active" : ""}`}
          id="main-nav"
          aria-label="Primary Navigation"
        >
          <ul className="nav-list">
            <li>
              <Link
                href="/"
                className={`nav-link ${pathname === "/" ? "active" : ""}`}
                onClick={closeMenus}
              >
                HOME
              </Link>
            </li>

            <li
              className="nav-item-dropdown"
              onMouseEnter={() => setInteriorsDropdownOpen(true)}
              onMouseLeave={() => setInteriorsDropdownOpen(false)}
            >
              <Link
                href="/interiors"
                className={`nav-link ${pathname.startsWith("/interiors") ? "active" : ""}`}
                onClick={closeMenus}
              >
                INTERIORS
              </Link>
              <div className={`nav-dropdown-panel ${interiorsDropdownOpen ? "open" : ""}`}>
                <div className="nav-dropdown-grid">
                  {INTERIORS_CATEGORIES.map((category) => (
                    <div key={category.title} className="nav-dropdown-col">
                      <Link href={category.href} className="nav-dropdown-heading" onClick={closeMenus}>
                        {category.title}
                      </Link>
                      <ul>
                        {category.items.map((item) => (
                          <li key={item.slug}>
                            <Link href={`${category.href}#${item.slug}`} onClick={closeMenus}>
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </li>

            <li>
              <Link
                href="/services"
                className={`nav-link ${pathname === "/services" ? "active" : ""}`}
                onClick={closeMenus}
              >
                SERVICES
              </Link>
            </li>
            <li>
              <Link
                href="/portfolio"
                className={`nav-link ${pathname === "/portfolio" ? "active" : ""}`}
                onClick={closeMenus}
              >
                PORTFOLIO
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={`nav-link ${pathname === "/about" ? "active" : ""}`}
                onClick={closeMenus}
              >
                ABOUT RAK
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className={`nav-link ${pathname === "/blog" ? "active" : ""}`}
                onClick={closeMenus}
              >
                BLOG
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={`nav-link ${pathname === "/contact" ? "active" : ""}`}
                onClick={closeMenus}
              >
                CONTACT
              </Link>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <Link href="/contact#quote" className="btn btn-primary nav-cta" onClick={closeMenus}>
            GET A QUOTE
          </Link>
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
