import React from "react";

// Quiet, single-tone repeating texture: an abstract ribbon twist (open
// stroke, echoing the logo's own swoosh curves) paired sparingly with a
// small dividing-cell motif. Deliberately restrained — texture, not
// decoration, so it never competes with text sitting on top of it.
const BrandMotif = ({ className = "", tone = "#FFFFFF", opacity = 0.09, id }) => {
  const patternId = id || `brand-motif-${Math.random().toString(36).slice(2, 9)}`;

  return (
    <svg
      className={className}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="280"
          height="280"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(6)"
        >
          {/* ribbon twist, upright */}
          <path
            d="M20,55 C30,30 55,28 64,46 C72,62 54,72 40,64"
            stroke={tone}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity={opacity}
          />
          {/* same ribbon, smaller + rotated, offset across the tile */}
          <path
            d="M20,55 C30,30 55,28 64,46 C72,62 54,72 40,64"
            stroke={tone}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity={opacity}
            transform="translate(150,150) rotate(-24) scale(0.8)"
          />
          {/* dividing-cell motif: two small circles, one mid-split */}
          <g transform="translate(210,60)" opacity={opacity}>
            <circle r="5" fill="none" stroke={tone} strokeWidth="1.5" />
            <circle cx="16" cy="4" r="3.4" fill="none" stroke={tone} strokeWidth="1.5" />
          </g>
          <g transform="translate(70,190)" opacity={opacity * 0.85}>
            <circle r="4" fill="none" stroke={tone} strokeWidth="1.5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
};

export default BrandMotif;
