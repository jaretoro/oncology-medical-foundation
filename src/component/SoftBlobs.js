import React from "react";

// Large, heavily blurred organic shapes for ambient background texture.
// Blue and magenta are deliberately balanced as co-leads here — the
// cyan/magenta pairing echoes fluorescence cell imagery, which is why
// both carry real weight rather than one dominating. Gold stays minor
// in the ambient layer; its job on this site is CTAs, not atmosphere.
const SoftBlobs = ({ className = "" }) => (
  <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
    <div className="absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-brand-blue/35 blur-[110px]" />
    <div className="absolute -top-20 right-[-80px] h-[420px] w-[420px] rounded-full bg-brand-magenta/30 blur-[110px]" />
    <div className="absolute top-1/2 left-1/3 h-[380px] w-[380px] rounded-full bg-brand-magenta/20 blur-[120px]" />
    <div className="absolute bottom-[-60px] right-1/4 h-[340px] w-[340px] rounded-full bg-brand-blue/25 blur-[110px]" />
    <div className="absolute top-1/4 left-1/2 h-[260px] w-[260px] rounded-full bg-brand-gold/15 blur-[110px]" />
  </div>
);

export default SoftBlobs;
