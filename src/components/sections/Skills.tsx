"use client";

import React, { useMemo, useState } from "react";
import { SKILL_GROUPS, type SkillFamily, type SkillItem } from "@/lib/data";
import { useInView } from "@/lib/hooks";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechLogo, getBrandGlow, isBrand } from "@/components/ui/TechLogo";

export function Skills() {
  const allSkills = useMemo(
    () => SKILL_GROUPS.flatMap((group) => group.skills),
    []
  );
  const families = useMemo(
    () => ["All" as const, ...SKILL_GROUPS.map((g) => g.family)],
    []
  );

  const [selectedFamily, setSelectedFamily] = useState<"All" | SkillFamily>("All");
  const [activeSkill, setActiveSkill] = useState<SkillItem>(allSkills[0]);
  const { ref: gridRef, isInView } = useInView<HTMLDivElement>({
    threshold: 0.12,
    once: true,
  });

  return (
    <section id="skills" className="section-pad border-t border-[var(--line)]">
      <style>{`
        @keyframes skill-logo-pop {
          0% {
            opacity: 0;
            transform: scale(0.76) translateY(8px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .skill-inspector-pop {
          animation: skill-logo-pop 380ms var(--ease) both;
        }
        .skill-tile {
          opacity: 0;
          transform: translateY(16px) scale(0.96);
          transition:
            opacity 520ms var(--ease),
            transform 520ms var(--ease),
            background-color 280ms var(--ease),
            box-shadow 280ms var(--ease);
        }
        .skill-grid.is-revealed .skill-tile {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        .skill-grid.is-revealed .skill-tile.is-dimmed {
          opacity: 0.24;
        }
        @media (prefers-reduced-motion: reduce) {
          .skill-inspector-pop {
            animation: none;
          }
          .skill-tile {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>

      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="02"
            label="Skills"
            headingLead="The periodic table of"
            headingAccent="my stack."
          />

          {/* Family filter chips */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="rv flex flex-wrap gap-2"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {families.map((family) => {
              const active = selectedFamily === family;
              return (
                <button
                  key={family}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFamily(family)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    active
                      ? "bg-[var(--ink)] text-[var(--card)]"
                      : "bg-[var(--card)] text-[var(--ink-2)] shadow-[inset_0_0_0_1px_var(--line)] hover:text-[var(--ink)]"
                  }`}
                >
                  {family}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start">
          {/* 8-column desktop / 4-column mobile periodic grid */}
          <div
            ref={gridRef}
            className={`skill-grid grid flex-1 grid-cols-4 gap-2.5 sm:gap-3 md:grid-cols-8 ${
              isInView ? "is-revealed" : ""
            }`}
          >
            {allSkills.map((skill, idx) => {
              const row = Math.floor(idx / 8);
              const col = idx % 8;
              const delayMs = (row + col) * 40;
              const isMatch =
                selectedFamily === "All" || skill.family === selectedFamily;
              const isSelected = activeSkill.name === skill.name;

              return (
                <button
                  key={skill.name}
                  type="button"
                  onMouseEnter={() => setActiveSkill(skill)}
                  onFocus={() => setActiveSkill(skill)}
                  onClick={() => setActiveSkill(skill)}
                  style={{
                    transitionDelay: isInView ? `${delayMs}ms` : "0ms",
                  }}
                  aria-label={`${skill.name}, ${skill.family}`}
                  aria-pressed={isSelected}
                  className={`skill-tile group relative flex aspect-square flex-col justify-between rounded-2xl p-2.5 text-left ${
                    !isMatch ? "is-dimmed" : ""
                  } ${
                    isSelected
                      ? "bg-[var(--ink)] text-[var(--card)] shadow-[0_14px_30px_-14px_rgba(13,13,13,0.45)]"
                      : "bg-[var(--card)] text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--line)] hover:shadow-[inset_0_0_0_1px_rgba(13,13,13,0.35)]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? "text-[var(--faint)]" : "text-[var(--mute)]"
                      }`}
                    >
                      {String(skill.atomicNumber).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected
                          ? "bg-[var(--card)]"
                          : isBrand(skill.name)
                            ? "bg-[var(--ink)] opacity-45"
                            : "bg-[var(--faint)]"
                      }`}
                    />
                  </div>

                  <div>
                    <p className="text-lg font-bold tracking-[-0.03em] leading-none sm:text-xl">
                      {skill.symbol}
                    </p>
                    <p
                      className={`mt-1 truncate text-[10px] font-medium ${
                        isSelected ? "text-[var(--paper)]" : "text-[var(--mute)]"
                      }`}
                    >
                      {skill.name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky Inspector Panel */}
          <aside
            aria-live="polite"
            aria-label="Selected skill details"
            className="card-surface w-full shrink-0 p-7 lg:sticky lg:top-24 lg:w-[320px]"
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <span className="font-mono-label text-[var(--mute)]">
                Element {String(activeSkill.atomicNumber).padStart(2, "0")}
              </span>
              <span className="rounded-full bg-[var(--soft)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink-2)]">
                {activeSkill.family}
              </span>
            </div>

            <div className="my-6 flex items-center justify-center">
              <div
                key={activeSkill.name}
                className="skill-inspector-pop relative flex h-[178px] w-[178px] items-center justify-center rounded-3xl bg-[var(--paper)]"
                style={{
                  boxShadow: isBrand(activeSkill.name)
                    ? `0 18px 48px -10px ${getBrandGlow(activeSkill.name)}, inset 0 0 0 1px var(--line)`
                    : "inset 0 0 0 1px var(--line)",
                }}
              >
                <TechLogo name={activeSkill.name} size={132} />
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                {activeSkill.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--mute)]">
                Symbol: {activeSkill.symbol} ·{" "}
                {isBrand(activeSkill.name) ? "Technology" : "Concept / Library"}
              </p>

              <div className="mt-5 border-t border-[var(--line)] pt-4">
                <p className="font-mono-label text-[10px] text-[var(--faint)]">
                  Used in projects
                </p>
                {activeSkill.projects.length > 0 ? (
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {activeSkill.projects.map((proj) => (
                      <li
                        key={proj}
                        className="rounded-full bg-[var(--soft)] px-3 py-1 text-xs font-medium text-[var(--ink)]"
                      >
                        {proj}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs text-[var(--mute)]">
                    Core stack skill listed in résumé
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
