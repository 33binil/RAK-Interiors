"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HomeGsapAnimator({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // 1. Hero video subtle scroll parallax
      gsap.to("#hero .nits-hero-video", {
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 2. Craftsmanship section
      gsap.from("#craftsmanship .nits-figure-main", {
        y: 48,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#craftsmanship",
          start: "top 80%",
          once: true,
        },
      });

      gsap.fromTo(
        "#craftsmanship .nits-figure-inset",
        { y: 36 },
        {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: "#craftsmanship",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.from(
        "#craftsmanship .nits-craft-eyebrow, #craftsmanship .nits-craft-headline, #craftsmanship .nits-craft-lead, #craftsmanship .nits-craft-pillar, #craftsmanship .nits-craft-cta",
        {
          y: 30,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#craftsmanship",
            start: "top 75%",
            once: true,
          },
        }
      );

      // 3. Four Doors section header
      gsap.from("#services .nits-craft-eyebrow, #services .nits-doors-headline", {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#services",
          start: "top 80%",
          once: true,
        },
      });

      // 4. Homes & Businesses section
      gsap.from(
        "#interiors .nits-craft-eyebrow, #interiors .nits-doors-headline, #interiors .nits-sector-row",
        {
          y: 32,
          opacity: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#interiors",
            start: "top 78%",
            once: true,
          },
        }
      );

      // 5. Philosophy / Promise stance
      gsap.from(
        "#philosophy .nits-craft-eyebrow, #philosophy .nits-philosophy-headline",
        {
          y: 40,
          opacity: 0,
          duration: 0.95,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#philosophy",
            start: "top 82%",
            once: true,
          },
        }
      );

      // 6. Workshop Joinery section
      gsap.from(
        "#about .nits-craft-eyebrow, #about .nits-craft-headline, #about .nits-craft-lead, #about .nits-craft-pillar, #about .nits-craft-cta",
        {
          y: 30,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#about",
            start: "top 76%",
            once: true,
          },
        }
      );

      // 7. Curations header
      gsap.from(
        "#portfolio .nits-craft-eyebrow, #portfolio .nits-doors-headline, #portfolio .nits-body-copy",
        {
          y: 30,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#portfolio",
            start: "top 80%",
            once: true,
          },
        }
      );

      // 8. Practice Numbers band
      gsap.from(".nits-dark-band .nits-number-item", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".nits-numbers-wrap",
          start: "top 82%",
          once: true,
        },
      });

      // 9. Work Cycle 6-stage workflow
      gsap.from("#process .nits-workflow-header > *, #process .nits-workflow-card", {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#process",
          start: "top 78%",
          once: true,
        },
      });

      // 10. Guides from the studio
      gsap.from("#blog .nits-workflow-header > *, #blog .nits-guide-card", {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#blog",
          start: "top 78%",
          once: true,
        },
      });

      // 11. Project Brief Wizard
      gsap.from(
        "#consultation .nits-brief-head > *, #consultation .nits-wizard-sidebar, #consultation .nits-wizard-panel, #consultation .nits-direct-bar",
        {
          y: 32,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#consultation",
            start: "top 78%",
            once: true,
          },
        }
      );

      // 12. Dark Footer
      gsap.from(".nits-dark-footer .nits-footer-lead, .nits-dark-footer .nits-footer-col", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".nits-dark-footer",
          start: "top 88%",
          once: true,
        },
      });

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
