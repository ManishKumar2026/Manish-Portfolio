"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";

interface CertificateLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle: string;
}

export default function CertificateLightbox({
  isOpen,
  onClose,
  imageSrc,
  imageAlt,
  title,
  subtitle,
}: CertificateLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab") {
        e.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-lightbox-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-lightbox-title"
    >
      <div
        className="relative w-full max-w-3xl bg-obsidian border border-zinc-800 overflow-hidden animate-lightbox-scale"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-zinc-800">
          <div className="min-w-0">
            <h3
              id="certificate-lightbox-title"
              className="text-sm sm:text-base font-medium text-bone truncate"
            >
              {title}
            </h3>
            <p className="text-xs font-mono text-stone truncate">{subtitle}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="w-8 h-8 border border-zinc-800 flex items-center justify-center text-stone hover:text-bone hover:border-zinc-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-bone transition-colors flex-shrink-0"
            aria-label="Close certificate preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 bg-surface flex items-center justify-center">
          <div className="relative w-full aspect-[4/3] max-h-[70vh] overflow-hidden bg-white p-2 border border-zinc-800">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-contain p-1"
              sizes="(max-width: 768px) 95vw, 768px"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
