"use client";

import { useState } from "react";

const items = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "JavaScript",
  "REST APIs",
  "Tailwind CSS",
];

export function TechMarquee() {
  const [paused, setPaused] = useState(false);

  const stripText = `${items.join(" · ")} · `;

  return (
    <div className="marquee" data-paused={paused ? "true" : "false"}>
      <div className="marquee-viewport" aria-hidden="true">
        <div className="marquee-track">
          <span>{stripText}</span>
          <span>{stripText}</span>
          <span>{stripText}</span>
          <span>{stripText}</span>
        </div>
      </div>
      <button
        type="button"
        className="marquee-toggle"
        onClick={() => setPaused((prev) => !prev)}
      >
        {paused ? (
          <svg
            width="11"
            height="11"
            viewBox="0 0 12 12"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3 2.2v7.6L9.8 6 3 2.2Z" />
          </svg>
        ) : (
          <svg
            width="11"
            height="11"
            viewBox="0 0 12 12"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="2.5" y="2" width="2.4" height="8" rx="0.6" />
            <rect x="7.1" y="2" width="2.4" height="8" rx="0.6" />
          </svg>
        )}
        <span>
          {paused ? "Play" : "Pause"}
          <span className="visually-hidden"> marquee</span>
        </span>
      </button>
    </div>
  );
}
