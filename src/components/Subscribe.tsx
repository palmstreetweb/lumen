"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { subscribeContent, interests } from "@/lib/content";
import ThemedSelect from "./ThemedSelect";

export default function Subscribe() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(interests[0].value);
  const [submitted, setSubmitted] = useState(false);
  const [emailErr, setEmailErr] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = /\S+@\S+\.\S+/.test(email.trim());
    if (!ok) {
      setEmailErr("Please use a real email address.");
      return;
    }
    setEmailErr(null);
    setSubmitted(true);
  };

  return (
    <section id="subscribe" className="px-6 lg:px-10 py-20 md:py-32 border-t border-rule">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left column — type */}
        <div className="lg:col-span-5">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent mb-4">
            §05 — Subscribe
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink display-tight leading-[0.95] mb-6">
            {subscribeContent.heading}
          </h2>
          <p className="font-sans text-base md:text-lg text-ink-muted leading-relaxed max-w-md">
            {subscribeContent.body}
          </p>
        </div>

        {/* Right column — form */}
        <div className="lg:col-span-7 lg:col-start-6">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                noValidate
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 gap-8 bg-bg-section/60 p-6 md:p-10 border border-rule"
              >
                <div>
                  <label
                    htmlFor="sub-name"
                    className="block font-mono text-[10px] tracking-[0.2em] uppercase text-ink-soft mb-2"
                  >
                    Your name
                  </label>
                  <input
                    id="sub-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    autoComplete="name"
                    className="field-underline w-full bg-transparent py-3 font-sans text-base text-ink placeholder:text-ink-soft"
                    placeholder="e.g. Maya Patel"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sub-email"
                    className="block font-mono text-[10px] tracking-[0.2em] uppercase text-ink-soft mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="sub-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailErr) setEmailErr(null);
                    }}
                    required
                    autoComplete="email"
                    aria-invalid={!!emailErr}
                    aria-describedby={emailErr ? "sub-email-error" : undefined}
                    className="field-underline w-full bg-transparent py-3 font-sans text-base text-ink placeholder:text-ink-soft"
                    placeholder="reader@example.com"
                  />
                  {emailErr && (
                    <p
                      id="sub-email-error"
                      role="alert"
                      className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent"
                    >
                      {emailErr}
                    </p>
                  )}
                </div>

                <ThemedSelect
                  label="What should we send you?"
                  options={interests}
                  value={interest}
                  onChange={setInterest}
                />

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 border-t border-rule">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-ink text-bg font-sans text-sm tracking-wide px-7 py-3.5 rounded-full hover:bg-accent transition-colors min-h-[48px]"
                  >
                    {subscribeContent.cta} →
                  </button>
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-soft sm:ml-auto">
                    Unsubscribe in one click.
                  </p>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                role="status"
                aria-live="polite"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-bg-section/60 p-10 md:p-14 border border-rule"
              >
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent mb-4">
                  ● Subscribed
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-ink display-tight mb-4">
                  {subscribeContent.successHeading}
                </h3>
                <p className="font-sans text-base text-ink-muted leading-relaxed max-w-md">
                  {subscribeContent.successBody} You picked{" "}
                  <span className="text-ink italic">
                    {interests.find((i) => i.value === interest)?.label.toLowerCase()}
                  </span>
                  .
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                  }}
                  className="mt-6 font-mono text-[11px] tracking-[0.18em] uppercase text-ink-muted hover:text-accent transition-colors"
                >
                  ← Subscribe another reader
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
