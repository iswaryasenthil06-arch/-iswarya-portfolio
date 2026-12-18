"use client";

import React from "react";
import { CERTIFICATIONS } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="section-pad border-y border-[var(--line)] bg-[var(--card)]"
    >
      <style>{`
        .cert-row {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          transition: color 360ms var(--ease);
        }
        .cert-row::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background-color: var(--ink);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 460ms var(--ease);
        }
        .cert-row:hover::before,
        .cert-row:focus-within::before {
          transform: scaleX(1);
        }
        .cert-row:hover,
        .cert-row:focus-within {
          color: var(--card);
        }
        .cert-row:hover .cert-muted,
        .cert-row:focus-within .cert-muted {
          color: rgba(255, 255, 255, 0.72);
        }
        .cert-arrow {
          opacity: 0;
          transform: translateX(-8px);
          transition:
            opacity 320ms var(--ease),
            transform 320ms var(--ease);
        }
        .cert-row:hover .cert-arrow,
        .cert-row:focus-within .cert-arrow {
          opacity: 1;
          transform: translateX(0);
        }
        @media (prefers-reduced-motion: reduce) {
          .cert-row,
          .cert-row::before,
          .cert-arrow {
            transition: none;
          }
        }
      `}</style>

      <div className="container-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              index="04"
              label="Certifications"
              headingLead="Always"
              headingAccent="learning."
            />
            <p
              className="rv mt-4 font-mono-label text-[var(--mute)]"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              {CERTIFICATIONS.length} verified credentials
            </p>
          </div>

          <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {CERTIFICATIONS.map((cert, idx) => (
              <li
                key={cert.index}
                tabIndex={0}
                style={{ "--i": idx } as React.CSSProperties}
                className="cert-row rv group flex flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                  <span className="cert-muted font-mono-label text-[var(--faint)] shrink-0">
                    {cert.index}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold tracking-[-0.025em]">
                      {cert.title}
                    </h3>
                    <p className="cert-muted mt-1 text-sm text-[var(--mute)]">
                      {cert.issuer}
                      {cert.credentialId
                        ? ` · Credential ID: ${cert.credentialId}`
                        : ""}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 pl-8 sm:pl-0 shrink-0">
                  <span className="cert-muted font-mono text-xs text-[var(--mute)]">
                    {cert.date}
                  </span>
                  <span aria-hidden="true" className="cert-arrow text-lg">
                    ↗
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
