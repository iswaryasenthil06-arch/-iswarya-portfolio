"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function About() {
  const [flipped, setFlipped] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const pendulumRef = useRef<HTMLDivElement | null>(null);

  // Damped pendulum physics + subtle idle sway
  useEffect(() => {
    const touch = window.matchMedia("(hover: none)").matches;
    setIsTouchDevice(touch);

    if (prefersReducedMotion()) return;

    let angle = 0;
    let velocity = 0;
    let lastX: number | null = null;
    let lastTime = performance.now();
    let rafId = 0;

    const stiffness = 0.045;
    const damping = 0.91;

    const onPointerMove = (e: PointerEvent) => {
      if (lastX === null) {
        lastX = e.clientX;
        return;
      }
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      velocity += Math.max(-18, Math.min(18, dx)) * 0.028;
    };

    const tick = (now: number) => {
      const dt = Math.min(32, now - lastTime) / 16.667;
      lastTime = now;

      const idleTarget = Math.sin(now * 0.0014) * 1.4;
      const force = (idleTarget - angle) * stiffness;
      velocity = (velocity + force * dt) * Math.pow(damping, dt);
      angle += velocity * dt;
      angle = Math.max(-12, Math.min(12, angle));

      if (pendulumRef.current) {
        pendulumRef.current.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped((prev) => !prev);
    }
  };

  const quickFacts = [
    { label: "Location", value: PROFILE.location },
    { label: "Education", value: PROFILE.educationShort },
    { label: "Internship", value: PROFILE.currentRole },
    { label: "Email", value: PROFILE.email },
  ];

  return (
    <section id="about" className="section-pad border-t border-[var(--line)]">
      <style>{`
        @keyframes lanyard-scroll {
          0% {
            transform: translateY(0%);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        .lanyard-track {
          animation: lanyard-scroll 8s linear infinite;
        }
        .id-pendulum {
          transform-origin: top center;
          will-change: transform;
        }
        .id-scene {
          perspective: 1200px;
        }
        .id-flipper {
          position: relative;
          width: 300px;
          height: 404px;
          transform-style: preserve-3d;
          transition: transform 720ms var(--ease);
        }
        .id-scene:hover .id-flipper.can-hover-flip,
        .id-flipper.is-flipped {
          transform: rotateY(180deg);
        }
        .id-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          border-radius: 24px;
          background: var(--card);
          box-shadow:
            inset 0 0 0 1px rgba(13, 13, 13, 0.12),
            0 24px 55px -24px rgba(13, 13, 13, 0.18);
          overflow: hidden;
        }
        .id-face-back {
          transform: rotateY(180deg);
        }
        .id-portrait-img {
          transition: transform 550ms var(--ease);
        }
        .id-scene:hover .id-portrait-img {
          transform: scale(1.06);
        }
        .id-holo {
          background: linear-gradient(
            135deg,
            #eceae4 0%,
            #ffffff 38%,
            #d4d1ca 65%,
            #f7f6f2 100%
          );
        }
        @media (prefers-reduced-motion: reduce) {
          .lanyard-track {
            animation: none;
          }
          .id-flipper,
          .id-portrait-img {
            transition: none;
          }
        }
      `}</style>

      <div className="container-shell">
        <SectionHeader
          index="01"
          label="About"
          headingLead="A closer"
          headingAccent="look."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)] lg:items-stretch lg:gap-8">
          {/* Left column: Summary + verified links */}
          <div className="card-surface rv flex flex-col justify-between p-7 md:p-8" style={{ "--i": 0 } as React.CSSProperties}>
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                Hi, I&apos;m {PROFILE.firstName}.
              </h3>
              <p className="mt-4 text-[0.98rem] leading-[1.68] text-[var(--ink-2)]">
                {PROFILE.resumeSummary}
              </p>
              <p className="mt-4 text-[0.92rem] leading-[1.65] text-[var(--mute)]">
                {PROFILE.aboutExtraLine}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5 pt-5 border-t border-[var(--line)]">
              <a
                href={PROFILE.resume}
                download="Iswaryasenthil.pdf"
                className="btn-pill btn-primary text-xs px-4 py-2.5"
              >
                Résumé ↓
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn-pill btn-secondary text-xs px-4 py-2.5"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-pill btn-secondary text-xs px-4 py-2.5"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Centre column: Hanging lanyard ID card */}
          <div
            className="rv flex flex-col items-center justify-start"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <div ref={pendulumRef} className="id-pendulum flex flex-col items-center">
              {/* Lanyard strap 30x56px */}
              <div
                aria-hidden="true"
                className="relative h-[56px] w-[30px] overflow-hidden rounded-b-sm bg-[var(--ink)] shadow-sm"
              >
                <div className="lanyard-track flex flex-col items-center py-1 text-[7px] font-mono tracking-[0.16em] text-[var(--paper)] opacity-85">
                  <span className="[writing-mode:vertical-rl] rotate-180 py-2">
                    {PROFILE.name.toUpperCase()} · {PROFILE.role.toUpperCase()}
                  </span>
                  <span className="[writing-mode:vertical-rl] rotate-180 py-2">
                    {PROFILE.name.toUpperCase()} · {PROFILE.role.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Metal clip */}
              <div
                aria-hidden="true"
                className="-mt-1 z-10 flex flex-col items-center"
              >
                <div className="h-3 w-5 rounded-sm border border-[rgba(13,13,13,0.3)] bg-[#d8d5ce]" />
                <div className="-mt-0.5 h-2.5 w-8 rounded-b-md border border-[rgba(13,13,13,0.28)] bg-[#c8c5bd]" />
              </div>

              {/* Flippable 300x404 ID card */}
              <div
                role="button"
                tabIndex={0}
                aria-pressed={flipped}
                aria-label="Developer ID card. Press Enter or click to flip between front details and summary."
                onClick={() => setFlipped((prev) => !prev)}
                onKeyDown={handleCardKeyDown}
                className="id-scene -mt-1 cursor-pointer select-none focus-visible:outline-none"
              >
                <div
                  className={`id-flipper ${!isTouchDevice ? "can-hover-flip" : ""} ${
                    flipped ? "is-flipped" : ""
                  }`}
                >
                  {/* FRONT */}
                  <div className="id-face flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between bg-[var(--ink)] px-5 py-3 text-[var(--card)]">
                        <span className="font-mono-label text-[10px] tracking-[0.18em]">
                          DEVELOPER ID
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[var(--paper)] opacity-70" />
                      </div>

                      {/* Portrait with halo & gray gradient ring */}
                      <div className="mt-5 flex justify-center">
                        <div className="relative rounded-2xl bg-[radial-gradient(circle,rgba(13,13,13,0.08)_0%,transparent_72%)] p-1.5">
                          <div className="rounded-[18px] bg-[linear-gradient(145deg,#ffffff,#d8d5ce)] p-[2px]">
                            <div className="h-[156px] w-[128px] overflow-hidden rounded-[16px] bg-[var(--paper)]">
                              <img
                                src="/portrait-bust.webp"
                                alt={`Portrait of ${PROFILE.name}`}
                                width={128}
                                height={156}
                                className="id-portrait-img h-full w-full object-cover object-top"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 px-5 text-center">
                        <p className="text-lg font-bold tracking-[-0.03em] text-[var(--ink)]">
                          {PROFILE.name}
                        </p>
                        <p className="text-xs font-medium text-[var(--mute)]">
                          {PROFILE.role}
                        </p>
                      </div>

                      <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-[var(--line)] px-5 pt-3 text-left">
                        <div>
                          <dt className="font-mono-label text-[9px] text-[var(--faint)]">
                            ID No.
                          </dt>
                          <dd className="mt-0.5 text-[11px] font-semibold text-[var(--ink)]">
                            IS-2026
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono-label text-[9px] text-[var(--faint)]">
                            Dept.
                          </dt>
                          <dd className="mt-0.5 text-[11px] font-semibold text-[var(--ink)]">
                            B.Sc. IT
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono-label text-[9px] text-[var(--faint)]">
                            Valid till
                          </dt>
                          <dd className="mt-0.5 text-[11px] font-semibold text-[var(--ink)]">
                            {PROFILE.graduationYear}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Barcode + grayscale holographic sticker */}
                    <div className="flex items-center justify-between border-t border-[var(--line)] px-5 py-3">
                      <svg
                        width="148"
                        height="24"
                        viewBox="0 0 148 24"
                        aria-hidden="true"
                        className="text-[var(--ink)] opacity-80"
                      >
                        {[
                          2, 6, 10, 13, 18, 22, 24, 29, 34, 37, 42, 46, 51, 54, 59,
                          64, 68, 71, 77, 81, 84, 90, 95, 98, 103, 107, 113, 117,
                          122, 126, 132, 136, 141, 145,
                        ].map((x, idx) => (
                          <rect
                            key={x}
                            x={x}
                            y="2"
                            width={idx % 3 === 0 ? 2.5 : 1.2}
                            height="20"
                            fill="currentColor"
                          />
                        ))}
                      </svg>
                      <div
                        aria-hidden="true"
                        className="id-holo flex h-7 w-11 items-center justify-center rounded-md border border-[rgba(13,13,13,0.16)] font-mono text-[9px] font-semibold tracking-wider text-[var(--ink-2)]"
                      >
                        IS·26
                      </div>
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="id-face id-face-back flex flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                        <span className="font-mono-label text-[10px] text-[var(--mute)]">
                          What I am
                        </span>
                        <span className="font-mono-label text-[10px] text-[var(--faint)]">
                          {PROFILE.initials}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2.5 text-[0.82rem] leading-[1.45] text-[var(--ink-2)]">
                        {PROFILE.idCardBackLines.map((line) => (
                          <li key={line} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink)]"
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-[var(--line)] pt-4">
                      <p className="font-serif text-xl italic text-[var(--ink)]">
                        {PROFILE.name}
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-[var(--mute)]">
                        If found, say hello · {PROFILE.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 font-mono-label text-[10px] text-[var(--faint)]">
                Hover or tap card to flip
              </p>
            </div>
          </div>

          {/* Right column: Quick facts + paraphrase quote */}
          <div className="card-surface rv flex flex-col justify-between p-7 md:p-8" style={{ "--i": 2 } as React.CSSProperties}>
            <div>
              <h3 className="font-mono-label text-[var(--mute)]">Quick facts</h3>
              <dl className="mt-5 divide-y divide-[var(--line)]">
                {quickFacts.map((row) => (
                  <div key={row.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="font-mono-label text-[10px] text-[var(--faint)]">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--ink)] break-words">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <blockquote className="mt-8 border-t border-[var(--line)] pt-5">
              <p className="font-serif text-xl italic leading-snug text-[var(--ink-2)]">
                &ldquo;{PROFILE.aboutQuote}&rdquo;
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
