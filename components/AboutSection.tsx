"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { personalInfo, educationHistory } from "@/data/portfolio";
import { achievementsData, AchievementEntry } from "@/data/achievements";
import CertificateLightbox from "@/components/CertificateLightbox";
import Reveal from "@/components/Reveal";

export default function AboutSection() {
  const [selectedCert, setSelectedCert] = useState<AchievementEntry | null>(null);

  return (
    <section id="about" className="py-20 sm:py-28 border-b border-zinc-800/80 space-y-20">
      {/* Editorial Bio Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <Reveal className="lg:col-span-4 space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone block">
              01 / About
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-bone tracking-tight">
              Background
            </h2>
          </div>

          <div className="pt-4 border-t border-zinc-800/80 space-y-3 text-xs font-mono text-stone">
            <div>
              <span className="block text-zinc-500 uppercase tracking-wider text-[10px]">
                Education
              </span>
              <span className="text-bone block mt-0.5">
                {educationHistory[0].degree} — {educationHistory[0].field}
              </span>
              <span className="block mt-0.5">
                {educationHistory[0].institution} ({educationHistory[0].duration}) ·{" "}
                {educationHistory[0].status}
              </span>
            </div>
            <div>
              <span className="block text-zinc-500 uppercase tracking-wider text-[10px]">
                Location
              </span>
              <span className="text-bone block mt-0.5">{personalInfo.location}</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="lg:col-span-8 space-y-6 text-base sm:text-lg text-stone leading-relaxed">
          <p className="text-bone text-xl sm:text-2xl font-serif leading-snug">
            I&apos;m a Computer Science (AI &amp; ML) graduate, Class of 2026,
            focused on building practical machine learning and data-driven software
            in Python.
          </p>
          <p>
            My work centers on exploring raw datasets with NumPy, Pandas,
            Matplotlib, and Seaborn, and implementing supervised and unsupervised
            learning models for classification, regression, and clustering.
          </p>
          <p>
            Alongside data analysis and modeling, I am building backend services
            with FastAPI, Pydantic, and SQLAlchemy to turn machine learning
            workflows into reliable, deployable applications.
          </p>
        </Reveal>
      </div>

      {/* Recognition & Credentials Index */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-6">
        <Reveal className="lg:col-span-4 space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone block">
            Recognition
          </span>
          <h3 className="font-serif text-3xl text-bone tracking-tight">
            Achievements &amp; Certifications
          </h3>
        </Reveal>

        <div className="lg:col-span-8 divide-y divide-zinc-800/80 border-t border-b border-zinc-800/80">
          {achievementsData.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 60}>
              <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {item.type}
                    </span>
                    {item.year && (
                      <span className="font-mono text-[11px] text-zinc-500">
                        · {item.year}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm sm:text-base font-medium text-bone">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone">
                    {item.subtitle} — {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0">
                  {item.image && (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(item)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-bone hover:text-stone border-b border-zinc-700 hover:border-bone pb-0.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-bone"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                  {item.verifyUrl && (
                    <a
                      href={item.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-stone hover:text-bone transition-colors"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Certificate Lightbox */}
      <CertificateLightbox
        isOpen={selectedCert !== null && Boolean(selectedCert.image)}
        onClose={() => setSelectedCert(null)}
        imageSrc={selectedCert?.image || ""}
        imageAlt={
          selectedCert
            ? `${selectedCert.subtitle} certificate: ${selectedCert.title}`
            : ""
        }
        title={selectedCert?.title || ""}
        subtitle={selectedCert?.subtitle || ""}
      />
    </section>
  );
}
