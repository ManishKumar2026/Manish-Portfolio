"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import Reveal from "@/components/Reveal";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setStatus("error");
      setErrorMessage("Please enter your name.");
      return;
    }

    if (!formData.email.trim() || !validateEmail(formData.email)) {
      setStatus("error");
      setErrorMessage("Please provide a valid email address.");
      return;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setStatus("error");
      setErrorMessage("Please enter a message of at least 10 characters.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      await new Promise((res) => setTimeout(res, 600));

      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${formData.name.trim()}`
      );
      const body = encodeURIComponent(
        `Sender Name: ${formData.name.trim()}\nSender Email: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
      );

      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMessage(
        "Failed to process dispatch. Please use the direct email link."
      );
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: Editorial Contact Info */}
        <Reveal className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone block">
              04 / Contact
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl text-bone tracking-tight leading-[1.05]">
              Let&apos;s work <span className="italic">together.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-stone leading-relaxed">
            Open to AI/ML engineering roles, internships, and technical
            collaborations in Python, data analysis, and FastAPI backends.
          </p>

          <div className="space-y-4 pt-4 border-t border-zinc-800/80 text-sm">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Email
              </span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="font-mono text-bone hover:underline underline-offset-4 mt-0.5 inline-block"
              >
                {personalInfo.email}
              </a>
            </div>

            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Location
              </span>
              <span className="text-bone mt-0.5 block">{personalInfo.location}</span>
            </div>

            <div className="flex items-center gap-6 pt-2 font-mono text-xs uppercase tracking-wider">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-stone hover:text-bone transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-stone hover:text-bone transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right: Minimal Editorial Form */}
        <Reveal delay={80} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 border border-zinc-800 bg-surface/50 space-y-6"
            noValidate
          >
            {status === "error" && (
              <div className="p-3.5 border border-red-800/70 bg-red-950/30 text-xs text-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {status === "success" && (
              <div className="p-3.5 border border-emerald-800/70 bg-emerald-950/30 text-xs text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>
                  Your email client has been prepared. If it didn&apos;t open
                  automatically, please email{" "}
                  <strong>{personalInfo.email}</strong>.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block font-mono text-[10px] uppercase tracking-wider text-stone mb-2"
                >
                  Your Name *
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Alex Morgan"
                  disabled={status === "loading"}
                  className="w-full px-0 py-2.5 bg-transparent border-b border-zinc-700 text-sm text-bone placeholder-zinc-600 focus:outline-none focus:border-bone transition-colors"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-[10px] uppercase tracking-wider text-stone mb-2"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="alex@example.com"
                  disabled={status === "loading"}
                  className="w-full px-0 py-2.5 bg-transparent border-b border-zinc-700 text-sm text-bone placeholder-zinc-600 focus:outline-none focus:border-bone transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block font-mono text-[10px] uppercase tracking-wider text-stone mb-2"
              >
                Message *
              </label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tell me about the role or project..."
                disabled={status === "loading"}
                className="w-full px-0 py-2.5 bg-transparent border-b border-zinc-700 text-sm text-bone placeholder-zinc-600 focus:outline-none focus:border-bone transition-colors resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-bone text-obsidian font-mono text-xs uppercase tracking-[0.14em] font-medium hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Preparing...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
