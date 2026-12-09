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
      <div className="marquee-track" aria-hidden="true">
        <span>{stripText}</span>
        <span>{stripText}</span>
        <span>{stripText}</span>
        <span>{stripText}</span>
      </div>
      <button
        type="button"
        className="marquee-toggle"
        onClick={() => setPaused((prev) => !prev)}
      >
        {paused ? "Play marquee" : "Pause marquee"}
      </button>
    </div>
  );
}
