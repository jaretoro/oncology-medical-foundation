import React, { useState } from "react";

// Renders a static thumbnail + play button and only mounts the real
// YouTube iframe once clicked. Avoids loading a live embed (and its
// tracking scripts) for every visitor who never presses play — which
// also happens to be what most ad-blockers and browser tracking
// protection target, unlike a plain thumbnail image.
const YouTubeFacade = ({ videoId, title }) => {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        width="300"
        height="240"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="relative block w-[300px] h-[240px] group"
      aria-label={`Play video: ${title}`}
    >
      <img
        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
        alt=""
        className="w-full h-full object-cover"
      />
      <span className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-brand-blue-deep text-[20px] shadow-lg group-hover:scale-105 transition-transform">
          ▶
        </span>
      </span>
    </button>
  );
};

export default YouTubeFacade;
