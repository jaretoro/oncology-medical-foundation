import React from "react";
import PillButton from "./PillButton";
import SafeImage from "./SafeImage";

// One fundraising campaign: photo, goal, progress bar, and a donate CTA —
// the card pattern used for each of the foundation's capital campaigns.
const CampaignCard = ({ tag, title, goal, pct, image, reverse = false }) => (
  <div
    className={`flex flex-col ${
      reverse ? "md:flex-row-reverse" : "md:flex-row"
    } bg-white rounded-3xl overflow-hidden ring-1 ring-black/5`}
  >
    <div className="w-full md:w-[45%]">
      <SafeImage
        src={image}
        alt=""
        className="w-full h-[220px] md:h-full min-h-[220px] object-cover"
      />
    </div>
    <div className="w-full md:w-[55%] p-6 md:p-8 flex flex-col justify-center">
      {tag && (
        <span className="self-start text-[12px] uppercase tracking-wide font-semibold text-brand-blue-dark bg-brand-blue-light rounded-full px-3 py-1 mb-4">
          {tag}
        </span>
      )}
      <h3 className="font-display text-brand-ink text-[20px] md:text-[24px] mb-2">
        {title}
      </h3>
      <p className="text-gray-500 text-[14px] font-semibold mb-4">
        Goal: {goal}
      </p>
      <div className="w-full h-2 rounded-full bg-gray-100 relative overflow-hidden mb-6">
        <div
          className="h-2 rounded-full bg-brand-magenta"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div>
        <PillButton to="/support" variant="solid">
          Donate
        </PillButton>
      </div>
    </div>
  </div>
);

export default CampaignCard;
