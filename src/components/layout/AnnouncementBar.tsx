"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { X, ArrowRight } from "lucide-react";

const DISMISS_KEY = "bb-announce-v2";
const EYEBROW     = "TRATO IS NOW LIVE";
const MESSAGE     = "Our flagship POS just shipped across 5+ Nairobi locations.";
const CTA_TEXT    = "SEE WHAT'S NEW";
const CTA_HREF    = "/products/trato";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(DISMISS_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const dismiss = () => {
    try { localStorage.setItem(DISMISS_KEY, "1"); } catch { /* noop */ }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="banner"
      aria-label="Site announcement"
      className="relative z-50 px-8 py-2.5 pr-10"
      style={{ backgroundColor: "var(--bb-sage-light)" }}
    >
      {/* Single centered row that wraps gracefully on small screens */}
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">

        {/* Eyebrow — hidden below sm */}
        <span
          className="hidden sm:block font-mono text-[10px] font-semibold tracking-widest uppercase"
          style={{ color: "var(--bb-deep-forest)", opacity: 0.6 }}
        >
          {EYEBROW}
        </span>

        {/* Divider — hidden below sm */}
        <span
          className="hidden sm:block h-3.5 w-px"
          style={{ backgroundColor: "var(--bb-deep-forest)", opacity: 0.25 }}
          aria-hidden="true"
        />

        {/* Message */}
        <p
          className="font-mono text-label font-medium tracking-wide text-center sm:text-left"
          style={{ color: "var(--bb-dark-bg)" }}
        >
          {MESSAGE}
        </p>

        {/* CTA */}
        <Link
          href={CTA_HREF}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-widest uppercase transition-all duration-150 shrink-0"
          style={{
            border: "1.5px solid var(--bb-deep-forest)",
            color: "var(--bb-deep-forest)",
            backgroundColor: "transparent",
          }}
          onMouseEnter={(e: { currentTarget: { style: { backgroundColor: string; color: string; }; }; }) => {
            e.currentTarget.style.backgroundColor = "var(--bb-deep-forest)";
            e.currentTarget.style.color = "var(--bb-sage-light)";
          }}
          onMouseLeave={(e: { currentTarget: { style: { backgroundColor: string; color: string; }; }; }) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "var(--bb-deep-forest)";
          }}
        >
          {CTA_TEXT}
          <span
            className="flex h-4 w-4 items-center justify-center rounded-full"
            style={{ backgroundColor: "var(--bb-deep-forest)", color: "var(--bb-sage-light)" }}
          >
            <ArrowRight size={9} strokeWidth={2.5} />
          </span>
        </Link>
      </div>

      {/* Dismiss — absolutely positioned, always visible */}
      <button
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 transition-opacity hover:opacity-60"
        style={{ color: "var(--bb-deep-forest)" }}
      >
        <X size={13} strokeWidth={2.5} />
      </button>
    </div>
  );
}