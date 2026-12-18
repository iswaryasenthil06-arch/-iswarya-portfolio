"use client";

import React, { useState } from "react";
import { PROFILE } from "@/lib/data";
import { useScrollContext } from "@/lib/scroll";

function HoppingLine({
  text,
  italic = false,
}: {
  text: string;
  italic?: boolean;
}) {
  return (
    <span className={italic ? "serif-accent font-normal" : ""}>
      {Array.from(text).map((ch, idx) =>
        ch === " " ? (
          <span key={idx}>{" "}</span>
        ) : (
          <span key={idx} className="contact-hop-char inline-block">
            {ch}
          </span>
        )
      )}
    </span>
  );
}

export function Contact() {
  const { scrollToTarget } = useScrollContext();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="section-pad border-t border-[var(--line)] pb-12">
      <style>{`
        .contact-hop-char {
          transition: transform 320ms var(--ease);
        }
        .contact-hop-char:hover {
          transform: translateY(-0.16em);
        }
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .say-hello-badge {
          animation: spin-slow 18s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .contact-hop-char {
            transition: none;
          }
          .contact-hop-char:hover {
            transform: none;
          }
          .say-hello-badge {
            animation: none;
          }
        }
      `}</style>

      <div className="container-shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-4xl">
            <div className="section-tag rv" style={{ "--i": 0 } as React.CSSProperties}>
              <span>06</span>
              <span aria-hidden="true">—</span>
              <span>Contact</span>
            </div>

            <h2
              aria-label="Let's build something together."
              className="rv mt-2 text-[clamp(2.6rem,6.6vw,5.6rem)] font-bold tracking-[-0.048em] leading-[0.98] text-[var(--ink)]"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              <span aria-hidden="true" className="block">
                <HoppingLine text="Let's build" />
              </span>
              <span aria-hidden="true" className="block">
                <HoppingLine text="something" />{" "}
                <HoppingLine text="together." italic />
              </span>
            </h2>
          </div>

          {/* Circular spinning "say hello" badge */}
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label={`Send an email to ${PROFILE.email}`}
            className="rv relative inline-flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] transition-transform duration-300 hover:scale-105 self-start lg:mt-6"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            <svg
              viewBox="0 0 120 120"
              className="say-hello-badge h-24 w-24"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="say-hello-circle"
                  d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="9.5"
                fontFamily="var(--font-jetbrains-mono), monospace"
                letterSpacing="2.1"
              >
                <textPath href="#say-hello-circle" textLength="254">
                  SAY HELLO · SAY HELLO · SAY HELLO ·
                </textPath>
              </text>
            </svg>
            <span
              aria-hidden="true"
              className="absolute text-lg font-medium text-[var(--ink)]"
            >
              ↗
            </span>
          </a>
        </div>

        {/* Large Email + Copy chip */}
        <div
          className="rv mt-14 flex flex-wrap items-center gap-4 border-y border-[var(--line)] py-8"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-[clamp(1.25rem,3.3vw,2.65rem)] font-bold tracking-[-0.03em] text-[var(--ink)] underline decoration-[rgba(13,13,13,0.28)] underline-offset-8 transition-colors hover:decoration-[var(--ink)] break-all"
          >
            {PROFILE.email}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="btn-pill btn-secondary text-xs px-4 py-2"
            aria-label="Copy email address to clipboard"
          >
            <span aria-live="polite">{copied ? "Copied ✓" : "Copy"}</span>
          </button>
        </div>

        {/* Phone, GitHub, LinkedIn, Résumé */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono-label text-[10px] text-[var(--faint)]">
              Phone
            </p>
            <a
              href={PROFILE.phoneHref}
              className="mt-1.5 inline-block text-sm font-medium text-[var(--ink)] hover:underline underline-offset-4"
            >
              {PROFILE.phone}
            </a>
          </div>
          <div>
            <p className="font-mono-label text-[10px] text-[var(--faint)]">
              Location
            </p>
            <p className="mt-1.5 text-sm font-medium text-[var(--ink)]">
              {PROFILE.location}
            </p>
          </div>
          <div>
            <p className="font-mono-label text-[10px] text-[var(--faint)]">
              Profiles
            </p>
            <div className="mt-1.5 flex items-center gap-4 text-sm font-medium">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink)] hover:underline underline-offset-4"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:underline underline-offset-4"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                <span>LinkedIn ↗</span>
              </a>
            </div>
          </div>
          <div className="sm:text-right">
            <a
              href={PROFILE.resume}
              download="Iswaryasenthil.pdf"
              className="btn-pill btn-primary text-xs px-4 py-2.5"
            >
              Download Résumé ↓
            </a>
          </div>
        </div>

        {/* Footer bottom line */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[var(--line)] pt-6 text-xs text-[var(--mute)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="font-mono-label text-[var(--ink)] hover:underline underline-offset-4 self-start sm:self-auto"
          >
            Back to top ↑
          </button>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${PROFILE.name} on LinkedIn`}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink)] hover:underline underline-offset-4"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
            <span aria-hidden="true" className="text-[var(--faint)]">·</span>
            <p className="font-mono text-[11px]">Built with Next.js</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
