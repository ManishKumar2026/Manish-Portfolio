"use client";

import React from "react";
import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 border-t border-zinc-800/80 text-xs text-stone">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="font-mono">
          <span className="text-bone font-medium">{personalInfo.name}</span>
          <span className="mx-2 text-zinc-600">—</span>
          <span>{personalInfo.title}</span>
        </div>

        <div className="flex items-center gap-6 font-mono uppercase tracking-wider text-[11px]">
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-bone transition-colors"
          >
            GitHub
          </a>
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-bone transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.social.email}`}
            className="hover:text-bone transition-colors"
          >
            Email
          </a>
        </div>

        <p className="font-mono text-[11px] text-zinc-500">
          &copy; {currentYear} {personalInfo.name}
        </p>
      </div>
    </footer>
  );
}
