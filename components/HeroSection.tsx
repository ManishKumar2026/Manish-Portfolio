"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export default function HeroSection() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <section
      id="home"
      className="pt-28 sm:pt-36 pb-20 sm:pb-28 border-b border-zinc-800/80"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-end">
        {/* Left: Editorial Typography & Intro */}
        <div className="lg:col-span-8 space-y-8">
          <div
            className="hero-stagger flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-stone"
            style={{ animationDelay: "0ms" }}
          >
            <span>{personalInfo.title}</span>
            <span aria-hidden="true">/</span>
            <span>{personalInfo.location}</span>
          </div>

          <h1
            className="hero-stagger text-5xl sm:text-7xl lg:text-[5.25rem] font-semibold tracking-[-0.03em] leading-[0.98] text-bone"
            style={{ animationDelay: "80ms" }}
          >
            {personalInfo.name}
            <span className="block font-serif italic font-normal text-stone mt-2 text-4xl sm:text-6xl lg:text-[4.25rem]">
              Python, Data &amp; Machine Learning.
            </span>
          </h1>

          <p
            className="hero-stagger text-base sm:text-lg text-stone leading-relaxed max-w-xl"
            style={{ animationDelay: "160ms" }}
          >
            {personalInfo.heroIntro}
          </p>

          <div
            className="hero-stagger flex flex-wrap items-center gap-4 pt-2"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, "projects")}
              className="group inline-flex items-center gap-2 px-6 py-3 bg-bone text-obsidian text-xs font-mono uppercase tracking-[0.14em] font-medium hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone"
            >
              <span>Selected Work</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-700 text-bone text-xs font-mono uppercase tracking-[0.14em] hover:border-bone transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={personalInfo.resumePath}
              download="Manish_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-[0.14em] text-stone hover:text-bone transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-bone"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        {/* Right: Editorial Portrait Frame */}
        <div
          className="hero-stagger lg:col-span-4"
          style={{ animationDelay: "300ms" }}
        >
          <figure className="max-w-xs lg:max-w-none mx-auto">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-zinc-800 bg-surface">
              <Image
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                fill
                priority
                className="object-cover object-top grayscale-[12%] contrast-[1.03]"
                sizes="(max-width: 1024px) 320px, 360px"
              />
            </div>
            <figcaption className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2 font-mono text-[11px] text-stone">
              <span>B.E. AI &amp; ML · LTCE</span>
              <span>Class of 2026</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
