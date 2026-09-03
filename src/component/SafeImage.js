import React, { useState } from "react";
import { IoRibbonOutline } from "react-icons/io5";

// An <img> that degrades gracefully instead of showing the browser's
// broken-image glyph.
//
// Why this exists: much of the site's photography was hotlinked from
// oncomhfoundation.org, a domain that has since lapsed (NXDOMAIN), so
// those images fail for every visitor. Until the originals are restored
// into public/asset, this renders a quiet branded panel in their place
// so the page reads as intentional rather than broken.
//
// Once real photos are available, just point `src` at them — no other
// change needed, and this keeps protecting against future failures.
const SafeImage = ({ src, alt = "", className = "", tone = "blue", ...rest }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const toneClasses =
      tone === "magenta"
        ? "from-brand-magenta-light to-brand-magenta-light/40 text-brand-magenta/40"
        : "from-brand-blue-light to-brand-blue-light/40 text-brand-blue/40";
    return (
      <div
        className={`${className} bg-gradient-to-br ${toneClasses} flex items-center justify-center`}
        aria-label={alt || "Photograph coming soon"}
        role="img"
      >
        <IoRibbonOutline className="text-[28px]" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
      {...rest}
    />
  );
};

export default SafeImage;
