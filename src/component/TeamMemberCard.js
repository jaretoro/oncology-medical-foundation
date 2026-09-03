import React, { useState } from "react";
import SafeImage from "./SafeImage";

// Photo + bio, with the long ones (board veterans with decades of history)
// gated behind "Continue reading" so the page stays scannable — same
// pattern as StoryCard and EventCard use elsewhere.
const TeamMemberCard = ({ image, name, role, children, extra }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <li className="bg-white rounded-3xl ring-1 ring-black/5 overflow-hidden flex flex-col md:flex-row">
      <div className="w-full md:w-[36%] shrink-0">
        <SafeImage
          src={image}
          alt={name}
          tone="magenta"
          className="w-full h-[260px] md:h-full min-h-[260px] object-cover"
        />
      </div>
      <div className="w-full md:w-[64%] p-6 md:p-8">
        <h3 className="font-display text-brand-ink text-[20px] md:text-[22px] mb-1">
          {name}
        </h3>
        {role && (
          <p className="text-brand-magenta-dark text-[12px] uppercase tracking-wide font-semibold mb-4">
            {role}
          </p>
        )}
        <div className="text-gray-600 text-[14px] leading-relaxed">
          {children}
        </div>
        {extra && expanded && (
          <div className="text-gray-600 text-[14px] leading-relaxed mt-3">
            {extra}
          </div>
        )}
        {extra && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-brand-magenta-dark text-[13px] font-semibold hover:underline mt-4"
          >
            {expanded ? "Show less" : "Continue reading →"}
          </button>
        )}
      </div>
    </li>
  );
};

export default TeamMemberCard;
