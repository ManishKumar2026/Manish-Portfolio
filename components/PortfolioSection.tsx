"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { projectsData, Project } from "@/data/projects";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import Reveal from "@/components/Reveal";

type FilterCategory = "All" | "AI / ML" | "Data Science" | "Python";

const categories: FilterCategory[] = ["All", "AI / ML", "Data Science", "Python"];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projectsData;
    if (activeCategory === "Python") {
      return projectsData.filter((p) =>
        p.technologies.some((t) => t.toLowerCase().includes("python"))
      );
    }
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="py-20 sm:py-28 border-b border-zinc-800/80 space-y-16">
      {/* Header + Minimal Filter Tabs */}
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone block">
            02 / Selected Projects
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-bone tracking-tight">
            Featured Work
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-5 border-b border-zinc-800 pb-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`font-mono text-xs uppercase tracking-wider transition-colors pb-1 -mb-[9px] border-b focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-bone ${
                  isActive
                    ? "text-bone border-bone font-medium"
                    : "text-stone border-transparent hover:text-bone"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Varied Asymmetric Project Showcases */}
      <div className="space-y-24">
        {filteredProjects.map((project, index) => {
          const isReversed = index % 2 === 1;
          const indexNumber = String(index + 1).padStart(2, "0");

          return (
            <Reveal key={project.id} delay={index * 80}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Visual Showcase Frame */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group relative w-full aspect-[16/10] overflow-hidden border border-zinc-800 bg-surface block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone"
                    aria-label={`Open case study for ${project.name}`}
                  >
                    <Image
                      src={project.thumbnail}
                      alt={project.name}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 680px"
                    />
                  </button>
                </div>

                {/* Editorial Details */}
                <div
                  className={`lg:col-span-5 space-y-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
                      <span>{indexNumber}</span>
                      <span aria-hidden="true">/</span>
                      <span>{project.category}</span>
                      {project.badge && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-bone">{project.badge}</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl text-bone tracking-tight">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left hover:italic transition-all focus-visible:outline-none focus-visible:underline"
                      >
                        {project.name}
                      </button>
                    </h3>

                    <p className="text-xs font-mono text-stone">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-stone leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {/* Metrics Row (if present) */}
                  {project.metrics && project.metrics.length > 0 && (
                    <dl className="grid grid-cols-2 gap-4 py-4 border-t border-b border-zinc-800/80">
                      {project.metrics.slice(0, 2).map((metric) => (
                        <div key={metric.label}>
                          <dt className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            {metric.label}
                          </dt>
                          <dd className="text-xs sm:text-sm font-medium text-bone mt-0.5">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 border border-zinc-800 text-[11px] font-mono text-stone"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 6 && (
                      <span className="px-2 py-1 text-[11px] font-mono text-zinc-500">
                        +{project.technologies.length - 6}
                      </span>
                    )}
                  </div>

                  {/* Links & Case Study Trigger */}
                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-bone border-b border-bone pb-0.5 hover:opacity-75 transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-bone"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-stone hover:text-bone transition-colors"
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
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-stone hover:text-bone transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Case Study Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
