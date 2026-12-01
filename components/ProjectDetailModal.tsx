"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ArrowUpRight, Github } from "lucide-react";
import { Project, ArchitectureStep } from "@/data/projects";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm animate-lightbox-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-obsidian border border-zinc-800 overflow-y-auto animate-lightbox-scale text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-obsidian/95 backdrop-blur-sm border-b border-zinc-800">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-stone">
            <span>{project.category}</span>
            {project.badge && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-bone">{project.badge}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 border border-zinc-800 flex items-center justify-center text-stone hover:text-bone hover:border-zinc-600 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-bone"
            aria-label="Close project modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-10 space-y-10">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl sm:text-5xl text-bone tracking-tight">
              {project.name}
            </h2>
            <p className="text-sm font-mono text-stone">{project.subtitle}</p>
          </div>

          {/* Preview */}
          <div className="relative w-full aspect-[16/9] max-h-[380px] overflow-hidden border border-zinc-800 bg-surface">
            <Image
              src={project.thumbnail}
              alt={project.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
              priority
            />
          </div>

          {/* Links */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-4 pb-6 border-b border-zinc-800">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-bone text-obsidian font-mono text-xs uppercase tracking-wider font-medium hover:bg-white transition-colors"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-zinc-700 text-bone font-mono text-xs uppercase tracking-wider hover:border-bone transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          )}

          {/* Metrics */}
          {project.metrics && project.metrics.length > 0 && (
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-4 border-b border-zinc-800">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {m.label}
                  </dt>
                  <dd className="text-sm font-medium text-bone mt-1">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-stone">
                Problem Statement
              </h3>
              <p className="text-sm text-stone leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-stone">
                Solution
              </h3>
              <p className="text-sm text-stone leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Architecture */}
          {project.architecture && project.architecture.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-stone">
                System Architecture
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {project.architecture.map((arch: ArchitectureStep) => (
                  <div
                    key={arch.step}
                    className="p-4 border border-zinc-800 bg-surface/60 space-y-2"
                  >
                    <span className="font-mono text-[10px] text-zinc-500 block">
                      {arch.step}
                    </span>
                    <h4 className="text-sm font-medium text-bone">{arch.title}</h4>
                    <p className="text-[11px] font-mono text-stone">{arch.subtitle}</p>
                    <p className="text-xs text-stone leading-relaxed">
                      {arch.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Findings */}
          {project.keyFindings && project.keyFindings.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-stone">
                Key Dataset Insights
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-stone">
                {project.keyFindings.map((finding, idx) => (
                  <li key={idx} className="border-l border-zinc-700 pl-3 py-0.5">
                    {finding}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Features */}
          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-stone">
              Features
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-stone">
              {project.mainFeatures.map((feat, idx) => (
                <li key={idx} className="border-l border-zinc-800 pl-3 py-0.5">
                  {feat}
                </li>
              ))}
            </ul>
          </div>

          {/* Contribution */}
          <div className="pt-6 border-t border-zinc-800 space-y-2">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-stone">
              My Contribution
            </h3>
            <p className="text-sm text-stone leading-relaxed">
              {project.myContribution}
            </p>
          </div>

          {/* Technologies */}
          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-stone">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 border border-zinc-800 text-xs font-mono text-bone"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
