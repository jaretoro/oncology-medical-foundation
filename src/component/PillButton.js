import React from "react";
import { Link } from "react-router-dom";

// Pill CTA with a trailing circular icon badge — the recurring button
// shape used across the whole redesigned site.
const PillButton = ({ to, href, children, variant = "solid", icon = "↗", target, rel, type, onClick }) => {
  const base =
    "inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full font-semibold text-[15px] transition-colors";
  const styles =
    variant === "solid"
      ? `${base} bg-brand-blue-deep text-white hover:bg-brand-ink`
      : variant === "magenta"
      ? `${base} bg-brand-magenta text-white hover:bg-brand-magenta-dark`
      : variant === "gold"
      ? `${base} bg-brand-gold text-brand-ink hover:bg-brand-gold-dark`
      : variant === "outline-magenta"
      ? `${base} bg-white text-brand-magenta-dark border border-brand-magenta/30 hover:border-brand-magenta`
      : `${base} bg-white text-brand-ink border border-black/10 hover:border-black/30`;

  const badgeTone =
    variant === "solid" || variant === "magenta"
      ? "bg-white/20 text-white"
      : variant === "gold"
      ? "bg-brand-ink/10 text-brand-ink"
      : variant === "outline-magenta"
      ? "bg-brand-magenta-light text-brand-magenta-dark"
      : "bg-brand-blue-light text-brand-blue-dark";

  const content = (
    <>
      <span>{children}</span>
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full ${badgeTone}`}
      >
        {icon}
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={styles}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={styles}>
        {content}
      </a>
    );
  }
  return (
    <button type={type || "button"} onClick={onClick} className={styles}>
      {content}
    </button>
  );
};

export default PillButton;
