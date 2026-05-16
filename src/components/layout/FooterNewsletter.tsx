/**
 * Client component — newsletter input with focus state
 */
"use client";
import { useState } from "react";

export default function FooterNewsletter() {
  const [email,     setEmail]     = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div>
      <p className="font-sans text-label tracking-widest uppercase mb-3"
        style={{ color: "var(--bb-fern)" }}>
        Stay Updated
      </p>
      {submitted ? (
        <p className="font-sans text-sm" style={{ color: "var(--bb-fern)" }}>
          ✓ You&apos;re on the list.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="your@company.com"
            className="flex-1 rounded-full px-4 py-2.5 font-sans text-sm outline-none transition-all"
            style={{
              backgroundColor: "var(--bb-dark-bg)",
              border:          "1px solid var(--bb-dark-border)",
              color:           "var(--bb-mint)",
            }}
            onFocus={e => (e.currentTarget.style.borderColor = "var(--bb-forest)")}
            onBlur={e  => (e.currentTarget.style.borderColor = "var(--bb-dark-border)")}
          />
          <button
            type="submit"
            className="rounded-full px-5 py-2.5 font-sans text-sm font-medium transition-colors"
            style={{ backgroundColor: "var(--bb-forest)", color: "var(--bb-mint)" }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = "var(--bb-deep-forest)")}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = "var(--bb-forest)")}
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
