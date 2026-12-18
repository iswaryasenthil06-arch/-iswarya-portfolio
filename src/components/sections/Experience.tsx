"use client";

import React, { useMemo, useRef } from "react";
import { EDUCATION, EXPERIENCE } from "@/lib/data";
import { useScrollProgress } from "@/lib/hooks";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface TimelineStop {
  id: string;
  kind: string;
  period: string;
  title: string;
  place: string;
  details: string[];
}

export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const rawProgress = useScrollProgress(timelineRef);
  // Normalize so spine grows smoothly while the timeline travels across mid-viewport
  const spineScale = Math.max(0, Math.min(1, (rawProgress - 0.14) / 0.62));

  const stops: TimelineStop[] = useMemo(() => {
    const eduStops: TimelineStop[] = EDUCATION.map((e) => ({
      id: e.id,
      kind: "Education",
      period: e.period,
      title: e.degree,
      place: `${e.institution}, ${e.location}`,
      details: [e.score],
    }));

    const expStops: TimelineStop[] = EXPERIENCE.map((x) => ({
      id: x.id,
      kind: "Internship",
      period: x.period,
      title: x.title,
      place: `${x.organization}, ${x.location}`,
      details: x.details,
    }));

    return [...eduStops, ...expStops];
  }, []);

  return (
    <section id="experience" className="section-pad">
      <div className="container-shell">
        <SectionHeader
          index="05"
          label="Experience"
          headingLead="The path"
          headingAccent="so far."
        />

        <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-[2px] bg-[var(--line)] sm:left-[15px]"
          />
          {/* Scroll-driven spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-[2px] origin-top bg-[var(--ink)] sm:left-[15px]"
            style={{ transform: `scaleY(${spineScale})` }}
          />

          <div className="space-y-8">
            {stops.map((stop, idx) => {
              const threshold = (idx + 0.15) / (stops.length + 1);
              const active = spineScale >= threshold;

              return (
                <article
                  key={stop.id}
                  style={{ "--i": idx } as React.CSSProperties}
                  className="rv relative"
                >
                  {/* Node dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-8 sm:-left-12 top-7 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border transition-all duration-500 ${
                      active
                        ? "border-[var(--ink)] bg-[var(--ink)] scale-100"
                        : "border-[var(--line)] bg-[var(--paper)] scale-90"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                        active ? "bg-[var(--card)]" : "bg-[var(--faint)]"
                      }`}
                    />
                  </span>

                  <div
                    className={`card-surface p-6 sm:p-8 ${
                      active ? "card-surface-active opacity-100" : "opacity-80"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-label text-[var(--mute)]">
                        {stop.period}
                      </span>
                      <span className="rounded-full bg-[var(--soft)] px-3 py-1 font-mono text-[10px] text-[var(--ink-2)]">
                        {stop.kind}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                      {stop.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--mute)]">
                      {stop.place}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-[var(--ink-2)]">
                      {stop.details.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}

            {/* Final dashed card */}
            <div className="rv relative" style={{ "--i": stops.length } as React.CSSProperties}>
              <span
                aria-hidden="true"
                className="absolute -left-8 sm:-left-12 top-7 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-dashed border-[rgba(13,13,13,0.35)] bg-[var(--paper)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--mute)]" />
              </span>

              <div className="rounded-3xl border border-dashed border-[rgba(13,13,13,0.28)] bg-transparent p-6 sm:p-8">
                <span className="font-mono-label text-[var(--mute)]">
                  Looking ahead
                </span>
                <p className="mt-2 text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                  Next —{" "}
                  <em className="serif-accent font-normal">Your team?</em>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
