"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

export interface ThemedSelectOption {
  value: string;
  label: string;
}

interface ThemedSelectProps {
  options: ThemedSelectOption[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  ariaLabel?: string;
}

/**
 * Fully themed select — replaces native OS chrome.
 * Keyboard: ArrowUp/Down, Home/End, Enter/Space to select, Esc to close, type-ahead.
 * ARIA: combobox + listbox pattern.
 */
export default function ThemedSelect({
  options,
  value,
  onChange,
  label,
  ariaLabel,
}: ThemedSelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, options.findIndex((o) => o.value === value))
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeBufferRef = useRef("");
  const typeTimerRef = useRef<number | null>(null);
  const listboxId = useId();
  const labelId = useId();

  const selected = options.find((o) => o.value === value) ?? options[0];

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (
        !triggerRef.current?.contains(e.target as Node) &&
        !listRef.current?.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Scroll active option into view
  useEffect(() => {
    if (!open || !listRef.current) return;
    const items = listRef.current.querySelectorAll<HTMLLIElement>("[role='option']");
    items[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const select = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement | HTMLUListElement>) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % options.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + options.length) % options.length);
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        select(activeIndex);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        // Type-ahead
        if (e.key.length === 1 && /\S/.test(e.key)) {
          typeBufferRef.current = (typeBufferRef.current + e.key).toLowerCase();
          if (typeTimerRef.current) window.clearTimeout(typeTimerRef.current);
          typeTimerRef.current = window.setTimeout(() => {
            typeBufferRef.current = "";
          }, 500);
          const match = options.findIndex((o) =>
            o.label.toLowerCase().startsWith(typeBufferRef.current)
          );
          if (match !== -1) setActiveIndex(match);
        }
    }
  };

  return (
    <div className="relative w-full">
      <label
        id={labelId}
        className="block font-mono text-[10px] tracking-[0.2em] uppercase text-ink-soft mb-2"
      >
        {label}
      </label>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-labelledby={labelId}
        aria-label={ariaLabel}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKey}
        className="field-underline w-full text-left bg-transparent py-3 pr-8 font-sans text-base text-ink flex items-center justify-between"
      >
        <span>{selected.label}</span>
        <svg
          className={`w-4 h-4 text-ink-muted transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          onKeyDown={onKey}
          className="absolute z-30 mt-2 w-full max-h-72 overflow-auto border border-rule bg-bg shadow-[0_12px_40px_rgba(26,22,18,0.15)] py-1"
        >
          {options.map((opt, i) => {
            const isActive = i === activeIndex;
            const isSelected = opt.value === value;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => select(i)}
                className={`px-4 py-3 cursor-pointer font-sans text-sm flex items-center justify-between ${
                  isActive
                    ? "bg-accent/10 text-ink"
                    : "text-ink-muted hover:bg-bg-section"
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    ✓
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
