"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";
import { useScrollContext } from "@/lib/scroll";

export function Hero() {
  const { scrollToTarget } = useScrollContext();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const soundBtnRef = useRef<HTMLButtonElement | null>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const userToggledSoundRef = useRef(false);
  const isVisibleRef = useRef(true);

  const syncPlayState = useCallback(async (allowSound: boolean) => {
    const video = videoRef.current;
    if (!video) return;

    if (allowSound) {
      video.muted = false;
      try {
        await video.play();
        setIsMuted(false);
        setAutoplayBlocked(false);
        return;
      } catch {
        // Browser blocked unmuted autoplay; fall back to muted playback
        setAutoplayBlocked(true);
      }
    }

    video.muted = true;
    setIsMuted(true);
    try {
      await video.play();
    } catch {
      // Ignore if paused by browser policy
    }
  }, []);

  // Set 0.75x playback rate on mount
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75;
    }
  }, []);

  // Attempt unmuted play on mount, fall back to muted if blocked
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion()) {
      video.muted = true;
      setIsMuted(true);
      return;
    }

    syncPlayState(true);
  }, [syncPlayState]);

  // Unlock sound on visitor's first pointerdown, keydown, or touchend outside the sound button
  useEffect(() => {
    let unlocked = false;

    const removeListeners = () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchend", unlock);
    };

    const unlock = async (e: Event) => {
      if (unlocked || userToggledSoundRef.current) {
        removeListeners();
        return;
      }
      if (
        e.target instanceof Node &&
        soundBtnRef.current?.contains(e.target)
      ) {
        return;
      }
      unlocked = true;
      removeListeners();

      const video = videoRef.current;
      if (!video || !isVisibleRef.current) return;
      video.muted = false;
      try {
        await video.play();
        setIsMuted(false);
        setAutoplayBlocked(false);
      } catch {
        video.muted = true;
        setIsMuted(true);
      }
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    window.addEventListener("touchend", unlock, { passive: true });

    return removeListeners;
  }, []);

  // Pause video (and voice) when < 35% of hero is visible; resume on return
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const visible = entry.intersectionRatio >= 0.35;
          isVisibleRef.current = visible;
          const video = videoRef.current;
          if (!video) continue;

          if (!visible) {
            video.pause();
          } else if (!prefersReducedMotion()) {
            video.play().catch(() => {});
          }
        }
      },
      { threshold: [0, 0.35, 0.7] }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const toggleSound = async () => {
    const video = videoRef.current;
    if (!video) return;
    userToggledSoundRef.current = true;
    setAutoplayBlocked(false);

    if (video.muted) {
      video.muted = false;
      setIsMuted(false);
      try {
        await video.play();
      } catch {
        video.muted = true;
        setIsMuted(true);
      }
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative min-h-[100svh] overflow-hidden bg-[var(--paper)] pt-20 pb-8 md:pt-22 md:pb-10 flex flex-col justify-between"
    >
      <style>{`
        .hero-ghost {
          font-family: var(--font-inter-tight), system-ui, sans-serif;
          font-weight: 800;
          letter-spacing: -0.055em;
          line-height: 0.85;
          font-size: clamp(4.8rem, 21vw, 19rem);
          color: transparent;
          -webkit-text-stroke: 1.4px rgba(13, 13, 13, 0.11);
          user-select: none;
          pointer-events: none;
        }
        .hero-video-wrap {
          height: min(56svh, 480px);
          max-width: 100%;
          aspect-ratio: 768 / 960;
        }
        @media (min-width: 768px) {
          .hero-video-wrap {
            height: min(67svh, 820px);
            max-height: calc(100svh - 220px);
          }
        }
        .hero-video {
          mix-blend-mode: multiply;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        @keyframes hero-ping {
          0% {
            transform: scale(1);
            opacity: 0.55;
          }
          80%, 100% {
            transform: scale(1.65);
            opacity: 0;
          }
        }
        .hero-sound-ping {
          animation: hero-ping 1.9s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-sound-ping {
            animation: none;
            display: none;
          }
        }
      `}</style>

      {/* Center stage: Ghost word + Talking video */}
      <div className="container-shell relative flex flex-1 flex-col items-center justify-center">
        <div
          aria-hidden="true"
          className="hero-ghost absolute inset-x-0 top-1/2 -translate-y-1/2 text-center whitespace-nowrap"
        >
          {PROFILE.firstName.toUpperCase()}
        </div>

        <div className="hero-video-wrap relative flex items-center justify-center">
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="auto"
            poster="/portrait-bust.webp"
            aria-label={`Self-introduction video of ${PROFILE.name}`}
            onPlay={() => {
              if (videoRef.current) {
                videoRef.current.playbackRate = 0.75;
              }
            }}
            className="hero-video"
          >
            <source src="/hero/hero.webm" type="video/webm" />
            <source src="/hero/hero.mp4" type="video/mp4" />
            Introduction video of {PROFILE.name}, {PROFILE.role}.
          </video>

          {/* Icon-only 46px sound button */}
          <div className="absolute right-3 bottom-3 z-20 md:right-4 md:bottom-6">
            <div className="relative inline-flex items-center justify-center">
              {autoplayBlocked && isMuted && (
                <span
                  aria-hidden="true"
                  className="hero-sound-ping absolute inset-0 rounded-full border border-[var(--ink)]"
                />
              )}
              <button
                ref={soundBtnRef}
                type="button"
                onClick={toggleSound}
                aria-label={
                  isMuted
                    ? "Play introduction voice audio"
                    : "Mute introduction voice audio"
                }
                aria-pressed={!isMuted}
                className="relative flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[var(--ink)] text-[var(--card)] shadow-[0_12px_28px_-10px_rgba(13,13,13,0.45)] transition-transform duration-300 hover:scale-105"
              >
                {isMuted ? (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M3 1.8v10.4L12 7 3 1.8Z" />
                  </svg>
                ) : (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="2" width="3" height="10" rx="0.8" />
                    <rect x="8.5" y="2" width="3" height="10" rx="0.8" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar: Role heading + CTAs */}
      <div className="container-shell relative z-20 mt-4 flex flex-col gap-5 border-t border-[var(--line)] pt-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-label text-[var(--mute)] mb-2">
            {PROFILE.location}
          </p>
          <h1 className="text-[clamp(2.2rem,5vw,4.35rem)] font-bold tracking-[-0.045em] leading-[0.98] text-[var(--ink)]">
            Full Stack{" "}
            <em className="serif-accent font-normal">Developer.</em>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToTarget("#work")}
            className="btn-pill btn-primary"
          >
            Explore work
          </button>
          <button
            type="button"
            onClick={() => scrollToTarget("#contact")}
            className="btn-pill btn-secondary"
          >
            Let&apos;s talk
          </button>
          <a
            href={PROFILE.resume}
            download="Iswaryasenthil.pdf"
            className="btn-pill btn-secondary"
          >
            Résumé ↓
          </a>
        </div>
      </div>
    </section>
  );
}
