"use client";

import { useState, useEffect, useRef } from "react";
import { business } from "@/lib/business";
import { content } from "@/lib/content";

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Monitor scroll state for changing styles on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock scroll, Esc exit, and trap keyboard tab focus in mobile menu drawer
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        triggerRef.current?.focus();
      }

      if (e.key === "Tab" && isMobileMenuOpen && menuRef.current) {
        const focusableElements = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button, [tabindex]:not([tabindex="-1"])'
        );
        
        if (focusableElements.length === 0) return;
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  // Set focus to the close button or first link on open
  useEffect(() => {
    if (isMobileMenuOpen && menuRef.current) {
      const firstFocusable = menuRef.current.querySelector<HTMLElement>("button, a");
      firstFocusable?.focus();
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-bg/90 backdrop-blur-md shadow-sm border-b border-bg-section/30 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo Brand Name */}
          <a
            href="#"
            className={`font-sans text-xl font-bold tracking-wider transition-colors duration-300 focus-visible:outline-2 ${
              isScrolled ? "text-ink" : "text-white"
            }`}
            aria-label={`${business.name} Home`}
          >
            {business.name}
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {content.nav.links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-sans text-sm font-medium tracking-wide transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100 ${
                  isScrolled ? "text-ink hover:text-ink/80" : "text-white/90 hover:text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Action */}
          <div className="hidden md:block">
            <a
              href={content.nav.cta.href}
              className={`font-sans text-sm font-semibold tracking-wide px-6 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
                isScrolled
                  ? "bg-accent text-on-accent hover:bg-accent-hover"
                  : "bg-white text-ink hover:bg-white/90"
              }`}
            >
              {content.nav.cta.name}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={triggerRef}
            onClick={() => setIsMobileMenuOpen(true)}
            className={`md:hidden p-2 rounded-md focus:outline-none transition-colors ${
              isScrolled ? "text-ink" : "text-white"
            }`}
            aria-expanded={isMobileMenuOpen}
            aria-haspopup="dialog"
            aria-label="Open main menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8h16M4 16h16"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        ref={menuRef}
        className={`fixed inset-0 min-h-[100dvh] h-[100dvh] w-full bg-bg z-[60] flex flex-col justify-between p-8 transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isMobileMenuOpen}
        aria-label="Mobile Navigation Menu"
        role="dialog"
        tabIndex={-1}
      >
        {/* Header inside mobile menu */}
        <div className="flex items-center justify-between">
          <span className="font-sans text-xl font-bold tracking-wider text-ink">
            {business.name}
          </span>
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              triggerRef.current?.focus();
            }}
            className="p-3 rounded-full hover:bg-bg-section transition-colors text-ink focus-visible:outline-2 focus-visible:outline-accent"
            aria-label="Close menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Stacked links with min-h-[48px] (tap targets rule) */}
        <nav className="flex flex-col space-y-4 my-auto">
          {content.nav.links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-sans text-2xl font-medium tracking-wide text-ink hover:text-accent transition-colors flex items-center min-h-[48px] py-2 focus-visible:outline-2 focus-visible:outline-accent"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action button inside mobile menu */}
        <div className="flex flex-col space-y-4 border-t border-bg-section/60 pt-6">
          <a
            href={content.nav.cta.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-sans text-base font-semibold text-center bg-accent text-on-accent flex items-center justify-center min-h-[48px] py-3.5 rounded-full shadow-sm hover:bg-accent-hover transition-colors focus-visible:outline-2 focus-visible:outline-accent"
          >
            {content.nav.cta.name}
          </a>
        </div>
      </div>
    </>
  );
}
