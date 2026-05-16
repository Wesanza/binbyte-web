/**
 * Client component — footer navigation links with hover effect
 */
"use client";
import Link from "next/link";

interface FooterNavLinkProps {
  href:      string;
  children:  React.ReactNode;
  small?:    boolean;
}

export default function FooterNavLink({ href, children, small }: FooterNavLinkProps) {
  const size = small ? "text-xs" : "text-sm";
  return (
    <Link
      href={href}
      className={`font-sans ${size} transition-colors duration-150 block`}
      style={{ color: "var(--bb-sage-mid)" }}
      onMouseEnter={e => (e.currentTarget.style.color = "var(--bb-mint)")}
      onMouseLeave={e => (e.currentTarget.style.color = "var(--bb-sage-mid)")}
    >
      {children}
    </Link>
  );
}
