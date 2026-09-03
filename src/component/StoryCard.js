import React, { useState } from "react";

// A case story: number + optional tag always visible, a one-line summary
// as the hook, and the full account behind a "Continue reading" toggle
// (same pattern team.js already uses for board bios) — turns a wall of
// text into something scannable without cutting any content.
const StoryCard = ({ caseNumber, tag, summary, name, location, children }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-3xl ring-1 ring-black/5 p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <span className="font-display text-gray-300 text-[26px] leading-none">
          {String(caseNumber).padStart(2, "0")}
        </span>
        {tag && (
          <span className="text-[12px] uppercase tracking-wide font-semibold text-brand-magenta-dark bg-brand-magenta-light rounded-full px-3 py-1">
            {tag}
          </span>
        )}
      </div>

      <p className="text-brand-ink text-[15px] md:text-[16px] leading-relaxed mb-4">
        {summary}
      </p>

      {expanded && (
        <div className="text-gray-600 text-[14.5px] leading-relaxed border-t border-black/10 pt-5 mt-1">
          {children}
        </div>
      )}

      <div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t border-black/10">
        <div>
          {name && (
            <p className="font-display text-brand-ink text-[15px]">{name}</p>
          )}
          {location && (
            <p className="text-brand-magenta-dark text-[12px] uppercase tracking-wide font-semibold">
              {location}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="text-brand-magenta-dark text-[13px] font-semibold hover:underline shrink-0"
        >
          {expanded ? "Show less" : "Continue reading →"}
        </button>
      </div>
    </div>
  );
};

export default StoryCard;
