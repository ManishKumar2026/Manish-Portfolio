"use client";

import React from "react";
import {
  SiPython,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiFastapi,
  SiPydantic,
  SiSqlalchemy,
  SiGit,
  SiGithub,
  SiJupyter,
  SiPostgresql,
} from "react-icons/si";
import { skillCategories } from "@/data/skills";
import Reveal from "@/components/Reveal";

function MatplotlibLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="#11557C" strokeWidth="1.5" />
      <path d="M12 12L12 3.5A8.5 8.5 0 0 1 19.3 7.8L12 12Z" fill="#E67E22" />
      <path d="M12 12L19.3 7.8A8.5 8.5 0 0 1 18.2 17.8L12 12Z" fill="#2ECC71" />
      <path d="M12 12L18.2 17.8A8.5 8.5 0 0 1 6.2 18.2L12 12Z" fill="#3498DB" />
    </svg>
  );
}

function SeabornLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 16c2.5-6 4.5-9 6.5-9s3.5 5 5.5 5 3.5-4 6-6"
        stroke="#76B7B2"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M3 19c2.5-3 5-5 7.5-5s4 3 6.5 3 2.5-1.5 4-3"
        stroke="#4C78A8"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EdaLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="13" width="3.5" height="7" fill="#A1A1AA" />
      <rect x="8.5" y="9" width="3.5" height="11" fill="#D4D4D8" />
      <rect x="14" y="5" width="3.5" height="15" fill="#F5F5F0" />
      <circle cx="18.5" cy="6.5" r="2.5" stroke="#A1A1AA" strokeWidth="1.5" />
    </svg>
  );
}

function RestApiLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 7L4 12l4 5M16 7l4 5-4 5M13.5 5l-3 14"
        stroke="#38BDF8"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const iconComponents: Record<string, React.ElementType> = {
  python: SiPython,
  numpy: SiNumpy,
  pandas: SiPandas,
  matplotlib: MatplotlibLogo,
  seaborn: SeabornLogo,
  eda: EdaLogo,
  sklearn: SiScikitlearn,
  fastapi: SiFastapi,
  pydantic: SiPydantic,
  sqlalchemy: SiSqlalchemy,
  restapi: RestApiLogo,
  git: SiGit,
  github: SiGithub,
  jupyter: SiJupyter,
  postgresql: SiPostgresql,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-28 border-b border-zinc-800/80 space-y-12">
      <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-5 space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone block">
            03 / Technology Stack
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-bone tracking-tight">
            Tools &amp; Stack
          </h2>
        </div>
        <p className="lg:col-span-7 text-sm text-stone max-w-xl">
          Core languages, analytical libraries, machine learning methods, and
          backend frameworks used across my projects.
        </p>
      </Reveal>

      <div className="divide-y divide-zinc-800/80 border-t border-b border-zinc-800/80">
        {skillCategories.map((cat, idx) => (
          <Reveal key={cat.category} delay={idx * 50}>
            <div className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
              <h3 className="lg:col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-stone pt-1">
                {cat.category}
              </h3>

              <div className="lg:col-span-8 flex flex-wrap gap-3">
                {cat.items.map((item) => {
                  const Icon = iconComponents[item.iconKey] || SiPython;
                  return (
                    <div
                      key={item.name}
                      title={item.name}
                      className="group inline-flex items-center gap-2.5 px-3.5 py-2 border border-zinc-800 bg-surface/60 hover:border-zinc-600 transition-colors duration-200"
                    >
                      <Icon
                        className="w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-105"
                        style={
                          item.brandColor &&
                          !["matplotlib", "seaborn", "eda", "restapi"].includes(
                            item.iconKey
                          )
                            ? { color: item.brandColor }
                            : undefined
                        }
                      />
                      <span className="text-xs sm:text-sm text-bone font-medium">
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
