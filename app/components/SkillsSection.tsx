"use client";

import { useState } from "react";

type SkillCategory = "Frontend" | "Backend & DB" | "Languages & Tools";

interface SkillItem {
  name: string;
  category: SkillCategory;
}

const skills: SkillItem[] = [
  { name: "JavaScript", category: "Frontend" },
  { name: "React.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend & DB" },
  { name: "Express.js", category: "Backend & DB" },
  { name: "MongoDB", category: "Backend & DB" },
  { name: "MySQL", category: "Backend & DB" },
  { name: "REST APIs", category: "Backend & DB" },
  { name: "Python", category: "Languages & Tools" },
  { name: "Java", category: "Languages & Tools" },
  { name: "C / C++", category: "Languages & Tools" },
  { name: "Git & GitHub", category: "Languages & Tools" },
];

const categories: Array<"All" | SkillCategory> = [
  "All",
  "Frontend",
  "Backend & DB",
  "Languages & Tools",
];

function padIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | SkillCategory>(
    "All"
  );

  const visibleSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section className="skills shell section reveal" id="skills">
      <div className="section-kicker">
        <span>03</span>
        <span>Toolkit</span>
      </div>
      <div className="skills-grid">
        <div className="skills-intro">
          <h2>
            Tools I use
            <br />
            <em>to make things work.</em>
          </h2>
          <div
            className="skill-filters"
            role="group"
            aria-label="Filter skills by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className="skill-filter-btn"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <ul className="skill-list" aria-label="Technical skills">
          {visibleSkills.map((skill, index) => (
            <li className="skill" key={skill.name}>
              <span>{padIndex(index)}</span>
              <div className="skill-text">
                <strong>{skill.name}</strong>
                <small>{skill.category}</small>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
