"use client";

import { useState, useEffect, useRef } from "react";
import { navLinks, heroContent } from "@/lib/content";
import Logo from "./Logo";

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        triggerRef.current?.focus();
      }
      if (e.key === "Tab" && isMobileMenuOpen && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          last.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen && menuRef.current) {
      const first = menuRef.current.querySelector<HTMLElement>("a, button");
      first?.focus();
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-bg/95 backdrop-blur-md border-b border-rule py-3"
            : "bg-transparent py-5 border-b border-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Left: wordmark + issue marker stacked */}
          <a href="#" aria-label="Lumen home" className="text-ink flex flex-col gap-0.5">
            <Logo className="text-[1.15rem] md:text-[1.3rem] leading-none" />
            <span className="hidden sm:block font-mono text-[9px] tracking-[0.22em] uppercase text-ink-muted leading-none">
              <span className="text-accent">●</span> {heroContent.issueLabel}
            </span>
          </a>

          {/* Right: nav links + subscribe */}
          <div className="hidden md:flex items-center gap-7 lg:gap-9">
            <nav className="flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans text-[13px] tracking-wide text-ink-muted hover:text-ink transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <a
              href="#subscribe"
              className="font-sans text-[13px] tracking-wide text-accent hover:text-accent-hover transition-colors border-b border-accent/40 hover:border-accent pb-px"
            >
              Subscribe →
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            ref={triggerRef}
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 -mr-2 text-ink"
            aria-expanded={isMobileMenuOpen}
            aria-haspopup="dialog"
            aria-label="Open menu"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 7h18M3 17h18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        ref={menuRef}
        className={`fixed inset-0 z-[60] bg-bg p-8 flex flex-col md:hidden transition-transform duration-300 ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Mobile menu"
        aria-hidden={!isMobileMenuOpen}
        tabIndex={-1}
      >
        <div className="flex items-center justify-between mb-12">
          <Logo className="text-[1.35rem] text-ink" />
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              triggerRef.current?.focus();
            }}
            className="p-3 -mr-3 text-ink"
            aria-label="Close menu"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink-muted mb-10">
          <span className="text-accent">●</span> {heroContent.issueLabel}
        </div>

        <nav className="flex flex-col">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-serif text-3xl py-4 text-ink border-b border-rule"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a
          href="#subscribe"
          onClick={() => setIsMobileMenuOpen(false)}
          className="mt-auto inline-flex items-center justify-center font-sans text-base bg-ink text-bg min-h-[48px] px-6 rounded-full"
        >
          Subscribe — $24 / issue →
        </a>
      </div>
    </>
  );
}
