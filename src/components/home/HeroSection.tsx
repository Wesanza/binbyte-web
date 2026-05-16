"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ACCENT_WORD = "Actually Works";

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-background"

    >
      <div
        className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12 pb-20"
        style={{ paddingTop: "clamp(100px, 14vh, 160px)" }}
      >
        <h1
          className="mb-6 font-display font-bold text-bb-dark-bg"
          style={{
            fontSize: "clamp(36px, 7.5vw, 96px)",
            lineHeight: "1.0",
            letterSpacing: "-0.03em",
          }}
        >
          We Build SaaS That{" "}
          <span style={{ color: "var(--bb-forest)" }}>{ACCENT_WORD}</span>
          {" "}for African Businesses.
        </h1>

        <p
          className="mb-10 font-sans text-sm leading-relaxed text-bb-charcoal max-w-lg"
        >
          BinByte Engineering designs and ships production-grade software
          platforms for businesses across Africa and beyond — built for the way
          African markets actually operate.
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-bb-dark-bg text-bb-mint font-sans text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full hover:bg-bb-deep-forest transition-colors"
          >
            START A PROJECT
          </Link>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold tracking-wide"
            style={{
              color: "var(--bb-forest)",
              textDecoration: "underline",
              textUnderlineOffset: "4px",
            }}
          >
            SEE OUR PRODUCTS
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full"
              style={{ backgroundColor: "var(--bb-forest)", color: "var(--bb-mint)" }}
            >
              <ArrowRight size={12} strokeWidth={2.5} />
            </span>
          </Link>
        </div>

        <div
          className="mt-16 sm:mt-24 font-sans text-xs tracking-widest uppercase"
          style={{ color: "var(--bb-forest)", opacity: 0.6 }}
        >
          SHIPPING PRODUCTION SOFTWARE ACROSS EAST AFRICA SINCE 2020
        </div>
      </div>
    </section>
  );
}