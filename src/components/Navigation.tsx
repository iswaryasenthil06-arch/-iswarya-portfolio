"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV, PROFILE } from "@/lib/data";
import { useScrollProgress } from "@/lib/hooks";
import { useScrollContext } from "@/lib/scroll";

export function Navigation() {
  const scrollProgress = useScrollProgress();
  const { scrollToTarget, setLocked } = useScrollContext();

  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [pillRect, setPillRect] = useState<{ left: number; width: number } | null>(
    null
  );

  const navPillRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV.map((item) => item.id);
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    els.forEach((el) => observer.observe(el));

    const resetHeroObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && window.scrollY < 160) {
            setActiveId("");
          }
        }
      },
      { threshold: 0.55 }
    );
    const heroEl = document.getElementById("hero");
    if (heroEl) resetHeroObserver.observe(heroEl);

    return () => {
      observer.disconnect();
      resetHeroObserver.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      if (!activeId) {
        setPillRect(null);
        return;
      }
      const btn = linkRefs.current[activeId];
      const container = navPillRef.current;
      if (!btn || !container) {
        setPillRect(null);
        return;
      }
      setPillRect({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeId]);

  useEffect(() => {
    setLocked(menuOpen);
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, setLocked]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      scrollToTarget(`#${id}`);
    }, menuOpen ? 180 : 0);
  };

  return (
    <>
      <style>{`
        .nav-progress {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          z-index: 60;
          pointer-events: none;
          background: transparent;
        }
        .nav-progress-bar {
          height: 100%;
          width: 100%;
          background: var(--ink);
          transform-origin: left center;
          will-change: transform;
        }
        .nav-initials {
          transition:
            transform 600ms var(--ease),
            background-color 350ms var(--ease),
            color 350ms var(--ease),
            border-color 350ms var(--ease);
        }
        .nav-brand:hover .nav-initials {
          transform: rotate(360deg);
        }
        .nav-full-name {
          transition:
            opacity 350ms var(--ease),
            transform 350ms var(--ease);
        }
        .nav-glass-pill {
          transition:
            background-color 380ms var(--ease),
            box-shadow 380ms var(--ease),
            backdrop-filter 380ms var(--ease);
        }
        .nav-glass-pill.is-scrolled {
          background-color: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow:
            inset 0 0 0 1px var(--line),
            0 12px 30px -16px rgba(13, 13, 13, 0.16);
        }
        .nav-indicator {
          transition:
            transform 420ms var(--ease),
            width 420ms var(--ease),
            opacity 250ms var(--ease);
        }
        .mobile-overlay {
          clip-path: circle(0% at calc(100% - 44px) 34px);
          transition: clip-path 560ms var(--ease);
        }
        .mobile-overlay.is-open {
          clip-path: circle(150% at calc(100% - 44px) 34px);
        }
        .mobile-overlay-link {
          opacity: 0;
          transform: translateY(18px);
          transition:
            opacity 420ms var(--ease),
            transform 420ms var(--ease);
          transition-delay: calc(var(--i, 0) * 55ms + 120ms);
        }
        .mobile-overlay.is-open .mobile-overlay-link {
          opacity: 1;
          transform: translateY(0);
        }
        @media (prefers-reduced-motion: reduce) {
          .nav-initials,
          .nav-full-name,
          .nav-glass-pill,
          .nav-indicator,
          .mobile-overlay,
          .mobile-overlay-link {
            transition: none !important;
          }
          .nav-brand:hover .nav-initials {
            transform: none;
          }
        }
      `}</style>

      {/* Top 2px scroll-progress bar */}
      <div className="nav-progress" aria-hidden="true">
        <div
          className="nav-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="container-shell flex items-center justify-between py-4 md:py-5">
          {/* Left: Round initials mark + name */}
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="nav-brand pointer-events-auto inline-flex items-center gap-3 rounded-full py-1 pr-2 text-left"
            aria-label={`${PROFILE.name} — Back to top`}
          >
            <span
              className={`nav-initials inline-flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold tracking-tight ${
                scrolled
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--card)]"
                  : "border-[rgba(13,13,13,0.28)] bg-transparent text-[var(--ink)]"
              }`}
            >
              {PROFILE.initials}
            </span>
            <span
              className={`nav-full-name text-sm font-medium tracking-tight text-[var(--ink)] ${
                scrolled
                  ? "pointer-events-none -translate-x-2 opacity-0"
                  : "translate-x-0 opacity-100"
              }`}
            >
              {PROFILE.name}
            </span>
          </button>

          {/* Desktop nav pill */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto hidden md:block"
          >
            <div
              ref={navPillRef}
              className={`nav-glass-pill relative inline-flex items-center gap-1 rounded-full p-1.5 ${
                scrolled ? "is-scrolled" : "bg-transparent"
              }`}
            >
              {/* Sliding solid ink indicator pill */}
              <span
                aria-hidden="true"
                className="nav-indicator pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-[var(--ink)]"
                style={{
                  width: pillRect ? `${pillRect.width}px` : "0px",
                  transform: pillRect
                    ? `translateX(${pillRect.left}px)`
                    : "translateX(0px)",
                  opacity: pillRect ? 1 : 0,
                }}
              />

              {NAV.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      linkRefs.current[item.id] = el;
                    }}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative z-10 rounded-full px-4 py-2 text-[0.84rem] font-medium tracking-tight transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--card)]"
                        : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Mobile Menu pill */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            className={`pointer-events-auto md:hidden rounded-full px-4 py-2 text-sm font-medium tracking-tight transition-colors ${
              scrolled || menuOpen
                ? "bg-[var(--ink)] text-[var(--card)]"
                : "bg-[rgba(255,255,255,0.85)] text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--line)] backdrop-blur-md"
            }`}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {/* Mobile full-screen overlay */}
      <div
        id="mobile-nav-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`mobile-overlay fixed inset-0 z-40 flex flex-col justify-between bg-[var(--paper)] px-6 pt-24 pb-10 md:hidden ${
          menuOpen ? "is-open pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <nav aria-label="Mobile links" className="flex flex-col gap-3">
          {NAV.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => handleNavClick(item.id)}
              style={{ "--i": idx } as React.CSSProperties}
              className="mobile-overlay-link flex items-baseline gap-4 border-b border-[var(--line)] py-3 text-left"
            >
              <span className="font-mono-label text-[var(--mute)]">
                0{idx + 1}
              </span>
              <span className="text-3xl font-bold tracking-[-0.04em] text-[var(--ink)]">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5 text-sm text-[var(--mute)]">
          <a
            href={PROFILE.resume}
            download
            tabIndex={menuOpen ? 0 : -1}
            className="btn-pill btn-primary text-xs"
          >
            Résumé ↓
          </a>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              className="hover:text-[var(--ink)]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              className="hover:text-[var(--ink)]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
