"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { getLenis } from "@/lib/lenis";
import Img from "@/components/Img";

/*
  Home hero. The film waits on its first frame under an introduction.
  The first attempt to scroll holds the page and plays the film once,
  with captions timed to its scenes. When it ends it stays paused on the
  last frame and the page scrolls again. Scrolling up again at the very
  top plays it backwards to the first frame and brings the introduction
  back.
*/

/*
  hero.mp4 is a 1080p, 5.5 s web encode (no audio, a keyframe every second
  so seeking stays smooth). Browsers cannot play video backwards smoothly,
  so hero-reverse.mp4 holds the same frames in reverse order and is shown
  while rewinding. Small screens use the 9:16 hero_mobile.mp4 and its
  reversed copy hero_mobile_reverse.mp4.
*/
const FAILSAFE_MS = 9000; // never hold the page longer than this

// Shown between these fractions of the film
const CAPTIONS = [
  { from: 0.04, to: 0.34, text: ["It starts with", "the interior design."] },
  { from: 0.4, to: 0.64, text: ["Then the way", "you arrive."] },
  { from: 0.72, to: 0.97, text: ["And every room", "you live in."] },
];

type Phase = "intro" | "playing" | "done" | "rewinding";

export default function HomeHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reverseRef = useRef<HTMLVideoElement>(null);
  const phaseRef = useRef<Phase>("intro");
  const [phase, setPhase] = useState<Phase>("intro");
  const [caption, setCaption] = useState(-1);

  const go = (next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  const hold = () => {
    const lenis = getLenis();
    lenis?.scrollTo(0, { immediate: true, force: true });
    lenis?.stop();
    document.documentElement.classList.add("hero-hold");
    window.scrollTo(0, 0);
  };

  const release = () => {
    getLenis()?.start();
    document.documentElement.classList.remove("hero-hold");
  };

  // Forward film over: rest on the last frame
  const finish = useCallback(() => {
    if (phaseRef.current === "done") return;
    const video = videoRef.current;
    if (video) {
      video.pause();
      if (Number.isFinite(video.duration)) video.currentTime = video.duration;
    }
    setCaption(-1);
    go("done");
    release();
    // get the reversed copy ready for a scroll back up
    const reverse = reverseRef.current;
    if (reverse && reverse.preload !== "auto") {
      reverse.preload = "auto";
      reverse.load();
    }
  }, []);

  // Rewind over: back on the first frame with the introduction
  const finishRewind = useCallback(() => {
    if (phaseRef.current !== "rewinding") return;
    const reverse = reverseRef.current;
    reverse?.pause();
    const video = videoRef.current;
    if (video) video.currentTime = 0;
    setCaption(-1);
    go("intro");
    release();
  }, []);

  const rewind = useCallback(() => {
    if (phaseRef.current !== "done") return;
    const reverse = reverseRef.current;
    if (!reverse || reverse.readyState < 2) {
      // not loaded yet: go straight back to the start
      const video = videoRef.current;
      if (video) video.currentTime = 0;
      go("intro");
      return;
    }
    go("rewinding");
    hold();
    reverse.currentTime = 0;
    reverse.play().catch(() => finishRewind());
  }, [finishRewind]);

  const start = useCallback(() => {
    if (phaseRef.current !== "intro") return;
    const video = videoRef.current;
    if (!video) return;
    go("playing");
    hold();

    video.currentTime = 0;
    video.play().catch(() => finish());
  }, [finish]);

  // Captions follow the film either way; its end releases the page
  useEffect(() => {
    if (phase !== "playing" && phase !== "rewinding") return;
    const backwards = phase === "rewinding";
    const video = backwards ? reverseRef.current : videoRef.current;
    if (!video) return;
    const end = backwards ? finishRewind : finish;

    let raf = 0;
    const tick = () => {
      const d = video.duration;
      if (Number.isFinite(d) && d > 0) {
        const t = video.currentTime / d;
        const p = backwards ? 1 - t : t; // position in the forward film
        setCaption(CAPTIONS.findIndex((c) => p >= c.from && p < c.to));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    video.addEventListener("ended", end);
    const failsafe = window.setTimeout(end, FAILSAFE_MS);
    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("ended", end);
      window.clearTimeout(failsafe);
    };
  }, [phase, finish, finishRewind]);

  // At the top, scrolling down plays the film and scrolling up rewinds it
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atTop = () => window.scrollY < 10;
    const holding = () =>
      phaseRef.current === "playing" || phaseRef.current === "rewinding";
    const canRewind = () => phaseRef.current === "done" && atTop();

    const onWheel = (e: WheelEvent) => {
      if (holding()) {
        e.preventDefault();
        return;
      }
      if (phaseRef.current === "intro" && atTop() && e.deltaY > 0) {
        e.preventDefault();
        start();
      } else if (canRewind() && e.deltaY < 0) {
        e.preventDefault();
        rewind();
      }
    };

    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (holding()) {
        e.preventDefault();
        return;
      }
      const dy = touchY - (e.touches[0]?.clientY ?? touchY);
      if (phaseRef.current === "intro" && atTop() && dy > 8) {
        e.preventDefault();
        start();
      } else if (canRewind() && dy < -8) {
        e.preventDefault();
        rewind();
      }
    };

    const DOWN = ["ArrowDown", "PageDown", " ", "Spacebar", "End"];
    const UP = ["ArrowUp", "PageUp", "Home"];
    const onKey = (e: KeyboardEvent) => {
      const down = DOWN.includes(e.key) && !e.shiftKey;
      const up = UP.includes(e.key) || (e.key === " " && e.shiftKey);
      if (!down && !up) return;
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.isContentEditable ||
          /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName))
      )
        return;
      if (holding()) {
        e.preventDefault();
        return;
      }
      if (down && phaseRef.current === "intro" && atTop()) {
        e.preventDefault();
        start();
      } else if (up && canRewind()) {
        e.preventDefault();
        rewind();
      }
    };

    // A page opened further down skips the introduction
    const onScroll = () => {
      if (phaseRef.current === "intro" && !atTop()) finish();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("hero-hold");
      getLenis()?.start();
    };
  }, [start, finish, rewind]);

  return (
    <section
      className="nits-hero-section hh-hero"
      id="hero"
      data-phase={phase}
      aria-labelledby="hh-title"
    >
      <video
        ref={videoRef}
        className="nits-hero-video"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source
          media="(max-width: 768px)"
          src="/videos/hero_mobile.mp4#t=0.001"
          type="video/mp4"
        />
        <source src="/videos/hero.mp4#t=0.001" type="video/mp4" />
      </video>
      <video
        ref={reverseRef}
        className="nits-hero-video hh-video-reverse"
        muted
        playsInline
        preload="none"
        aria-hidden="true"
      >
        <source
          media="(max-width: 768px)"
          src="/videos/hero_mobile_reverse.mp4"
          type="video/mp4"
        />
        <source src="/videos/hero-reverse.mp4" type="video/mp4" />
      </video>
      <div className="hh-scrim" aria-hidden="true" />

      {/* Before scrolling: who we are */}
      <div className="hh-intro container">
        <span className="hh-eyebrow">
          <span className="hh-dash" aria-hidden="true" />
          <span>
            Interior design &amp; fit-out · UAE ·{" "}
            <span className="hh-nowrap">Since 2011</span>
          </span>
        </span>
        <h1 className="hh-title" id="hh-title">
          RAK Interiors
        </h1>
        <p className="hh-lead">
          We design, manufacture and install interiors for homes and businesses
          across the UAE, with joinery made in our own German-equipped factory.
        </p>
      </div>

      <button
        type="button"
        className="hh-cue"
        onClick={start}
        aria-label="Play the film and step inside"
      >
        <span>Scroll to step inside</span>
        <span className="hh-cue-line" aria-hidden="true" />
      </button>

      {/* While the film plays */}
      <div className="hh-captions container" aria-live="polite">
        {CAPTIONS.map((c, i) => (
          <p
            key={i}
            className={`hh-caption ${caption === i ? "is-active" : ""}`}
          >
            {c.text.map((line) => (
              <span key={line} className="hh-caption-line">
                <span>{line}</span>
              </span>
            ))}
          </p>
        ))}
      </div>

      <button
        type="button"
        className="hh-skip"
        onClick={() =>
          phaseRef.current === "rewinding" ? finishRewind() : finish()
        }
      >
        Skip
      </button>

      {/* After the film */}
      <div className="hh-outro container">
        <p className="hh-outro-line">
          Designed, made and installed by one team.
        </p>
        <span className="hh-outro-cue">Scroll to explore</span>
      </div>

    </section>
  );
}
