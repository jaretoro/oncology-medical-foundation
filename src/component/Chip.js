import React from "react";

// Small eyebrow label: white pill, dot mark, tracked caps text.
// `people` switches the mark and text to magenta — used on the human /
// story side of the site (Stories, Team, survivor and testimonial
// sections), so magenta reads as a role rather than decoration.
const Chip = ({ children, tone, people = false }) => {
  const textTone = tone || (people ? "text-brand-magenta-dark" : "text-brand-blue-dark");
  const markTone = people ? "text-brand-magenta" : "text-brand-gold-dark";

  return (
    <span
      className={`inline-flex items-center gap-2 bg-white border border-black/5 shadow-sm rounded-full px-4 py-1.5 text-[12px] font-semibold uppercase tracking-wide ${textTone}`}
    >
      <span className={markTone}>✳</span>
      {children}
    </span>
  );
};

export default Chip;
