"use client";

import React, { useState } from "react";
import { PROJECTS, type ProjectItem } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechLogo } from "@/components/ui/TechLogo";

function MiniPreview({ projectId }: { projectId: string }) {
  if (projectId === "edubloom") {
    return (
      <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-4 text-[var(--ink)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--ink)] opacity-40" />
            <span className="h-2 w-2 rounded-full bg-[var(--ink)] opacity-25" />
            <span className="h-2 w-2 rounded-full bg-[var(--ink)] opacity-15" />
          </div>
          <div className="flex items-center gap-1 rounded-full bg-[var(--card)] px-2 py-0.5 font-mono text-[9px] text-[var(--mute)] shadow-[inset_0_0_0_1px_var(--line)]">
            <span className="font-semibold text-[var(--ink)]">EN</span>
            <span>/</span>
            <span>தமிழ்</span>
          </div>
        </div>

        <div className="my-3 space-y-2.5">
          <div className="rounded-xl bg-[var(--card)] p-3 shadow-[inset_0_0_0_1px_var(--line)]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--mute)]">
                PDF Upload · PyMuPDF
              </span>
              <span className="rounded bg-[var(--ink)] px-1.5 py-0.5 font-mono text-[8px] text-[var(--card)]">
                READY
              </span>
            </div>
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-[var(--soft)]" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[var(--soft)]" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {["Summaries", "Quizzes", "Flashcards", "Q & A"].map((tab, i) => (
              <div
                key={tab}
                className={`rounded-xl p-2.5 text-[10px] font-medium ${
                  i === 2
                    ? "bg-[var(--ink)] text-[var(--card)]"
                    : "bg-[var(--card)] text-[var(--ink-2)] shadow-[inset_0_0_0_1px_var(--line)]"
                }`}
              >
                <p className="font-mono text-[8px] opacity-60">0{i + 1}</p>
                <p className="mt-0.5">{tab}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--line)] pt-2 font-mono text-[9px] text-[var(--mute)]">
          <span>Netlify · Render</span>
          <span>Illustrative UI</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-4 text-[var(--ink)]">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
        <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--mute)]">
          Transcript Pipeline
        </span>
        <span className="rounded-full bg-[var(--card)] px-2 py-0.5 font-mono text-[9px] text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--line)]">
          NLTK
        </span>
      </div>

      <div className="my-3 space-y-2.5">
        <div className="rounded-xl bg-[var(--card)] p-3 shadow-[inset_0_0_0_1px_var(--line)]">
          <p className="font-mono text-[8px] uppercase text-[var(--faint)]">
            Vectorization · CountVectorizer
          </p>
          <div className="mt-2.5 flex items-end gap-1.5 h-10">
            {[45, 78, 52, 95, 64, 82, 40, 70].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-sm bg-[var(--ink)]"
                style={{ height: `${h}%`, opacity: 0.2 + (i % 3) * 0.25 }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-[var(--card)] p-2.5 shadow-[inset_0_0_0_1px_var(--line)]">
            <p className="font-mono text-[8px] text-[var(--mute)]">Mode A</p>
            <p className="mt-0.5 text-[11px] font-semibold">Extractive</p>
          </div>
          <div className="rounded-xl bg-[var(--ink)] p-2.5 text-[var(--card)]">
            <p className="font-mono text-[8px] opacity-65">Mode B</p>
            <p className="mt-0.5 text-[11px] font-semibold">Abstractive</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--line)] pt-2 font-mono text-[9px] text-[var(--mute)]">
        <span>Python · NLP</span>
        <span>Illustrative UI</span>
      </div>
    </div>
  );
}

export function Work() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0]?.id ?? "");

  return (
    <section id="work" className="section-pad border-t border-[var(--line)]">
      <style>{`
        .work-panel {
          transition: flex 620ms var(--ease), box-shadow 450ms var(--ease);
        }
        .work-preview {
          clip-path: inset(0 0 100% 0);
          opacity: 0;
          transition:
            clip-path 680ms var(--ease) 120ms,
            opacity 420ms var(--ease) 120ms;
        }
        .work-panel.is-open .work-preview {
          clip-path: inset(0 0 0% 0);
          opacity: 1;
        }
        .work-spine-plus {
          transition: transform 350ms var(--ease);
        }
        .work-panel:hover .work-spine-plus {
          transform: rotate(90deg);
        }
        @media (prefers-reduced-motion: reduce) {
          .work-panel,
          .work-preview,
          .work-spine-plus {
            transition: none;
          }
          .work-panel.is-open .work-preview {
            clip-path: none;
          }
        }
      `}</style>

      <div className="container-shell">
        <SectionHeader
          index="03"
          label="Selected work"
          headingLead="Things I've"
          headingAccent="built."
        />

        {/* Desktop horizontal expanding gallery */}
        <div className="mt-12 hidden lg:flex lg:gap-4" style={{ height: "min(78svh, 600px)" }}>
          {PROJECTS.map((project: ProjectItem) => {
            const isOpen = activeId === project.id;
            return (
              <article
                key={project.id}
                onMouseEnter={() => setActiveId(project.id)}
                className={`work-panel card-surface relative flex overflow-hidden ${
                  isOpen
                    ? "is-open flex-[8] card-surface-active"
                    : "flex-[1.2] min-w-[96px] hover:bg-[#faf9f6]"
                }`}
              >
                {/* Folded spine */}
                {!isOpen && (
                  <button
                    type="button"
                    aria-expanded={false}
                    aria-label={`Expand project ${project.title}`}
                    onFocus={() => setActiveId(project.id)}
                    onClick={() => setActiveId(project.id)}
                    className="flex h-full w-full flex-col items-center justify-between py-7 px-3"
                  >
                    <span className="font-mono-label text-[var(--mute)]">
                      {project.index}
                    </span>
                    <h3 className="[writing-mode:vertical-rl] rotate-180 text-xl font-bold tracking-[-0.03em] text-[var(--ink)] whitespace-nowrap">
                      {project.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="work-spine-plus flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-lg text-[var(--ink)]"
                    >
                      +
                    </span>
                  </button>
                )}

                {/* Expanded view */}
                {isOpen && (
                  <div className="grid h-full w-full grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] gap-8 p-8 xl:p-10">
                    <div className="flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono-label text-[var(--mute)]">
                            {project.index}
                          </span>
                          <span aria-hidden="true" className="text-[var(--faint)]">
                            ·
                          </span>
                          <span className="font-mono-label text-[var(--mute)]">
                            {project.kicker}
                          </span>
                        </div>

                        <h3 className="mt-3 text-3xl xl:text-4xl font-bold tracking-[-0.04em] leading-[1.04] text-[var(--ink)]">
                          {project.title}
                        </h3>

                        <p className="mt-4 text-[0.96rem] leading-[1.6] text-[var(--ink-2)]">
                          {project.description}
                        </p>

                        <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-2.5 text-[0.83rem] leading-[1.45] text-[var(--mute)]">
                          {project.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink)]"
                            >
                              <TechLogo name={t} size={13} />
                              <span>{t}</span>
                            </span>
                          ))}
                        </div>

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="btn-pill btn-primary text-xs px-4 py-2.5"
                          >
                            View on GitHub ↗
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="work-preview h-full min-h-0">
                      <MiniPreview projectId={project.id} />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Mobile / Tablet vertical accordion */}
        <div className="mt-10 flex flex-col gap-4 lg:hidden">
          {PROJECTS.map((project: ProjectItem) => {
            const isOpen = activeId === project.id;
            return (
              <article
                key={project.id}
                className={`card-surface overflow-hidden ${
                  isOpen ? "card-surface-active" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <div className="min-w-0">
                    <span className="font-mono-label text-[10px] text-[var(--mute)]">
                      {project.index} · {project.kicker}
                    </span>
                    <h3 className="mt-1 text-xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                      {project.title}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-base transition-transform duration-300 ${
                      isOpen ? "rotate-45 bg-[var(--ink)] text-[var(--card)]" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-[var(--line)] px-5 pt-4 pb-6 space-y-5">
                    <p className="text-sm leading-relaxed text-[var(--ink-2)]">
                      {project.description}
                    </p>

                    <ul className="space-y-2 text-xs leading-relaxed text-[var(--mute)]">
                      {project.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink)]"
                        >
                          <TechLogo name={t} size={13} />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>

                    <MiniPreview projectId={project.id} />

                    {project.github && (
                      <div>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-pill btn-primary text-xs px-4 py-2.5"
                        >
                          View on GitHub ↗
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
