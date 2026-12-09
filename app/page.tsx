import { CopyEmailButton } from "./components/CopyEmailButton";
import { ScrollRevealObserver } from "./components/ScrollRevealObserver";
import { SiteHeader } from "./components/SiteHeader";
import { TechMarquee } from "./components/TechMarquee";

const skills = [
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Python",
  "Java",
  "C / C++",
  "Tailwind CSS",
  "REST APIs",
  "Git & GitHub",
];

const learning = [
  "Full Stack Web Development using MERN Stack",
  "Java Programming",
  "Python Programming",
  "Data Structures & Algorithms",
];

const projectTags = ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"];

const projectHighlights = [
  "Dynamic preference filtering & live search",
  "Category-based recommendation scoring",
  "Secure Express & MongoDB backend APIs",
];

function Arrow() {
  return (
    <span className="arrow" aria-hidden="true">
      ↗
    </span>
  );
}

function padIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="hero shell" id="top">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              Available for opportunities · Mumbai, India
            </p>
            <h1>
              Building thoughtful
              <br />
              <em>digital experiences.</em>
            </h1>
            <p className="hero-lede">
              I&apos;m Uttam — a BSc IT student and MERN stack developer who
              enjoys turning ideas into clean, useful web products.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                See my work <Arrow />
              </a>
              <a className="text-link" href="#contact">
                Get in touch <Arrow />
              </a>
            </div>
            <ul className="hero-meta" aria-label="Quick highlights">
              <li>BSc IT · Class of 2026</li>
              <li>Full-Stack MERN</li>
              <li>
                <a
                  href="https://github.com/UttamVishwakarma096"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <Arrow />
                </a>
              </li>
            </ul>
          </div>

          <div
            className="hero-art"
            role="img"
            aria-label="Graphic monogram U.V for Uttam Vishwakarma, MERN developer"
          >
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="hero-card" aria-hidden="true">
              <span className="card-label">Currently learning</span>
              <strong>
                More ways to make
                <br />
                the web feel simple.
              </strong>
              <span className="card-mark">✳</span>
            </div>
            <div className="hero-initials" aria-hidden="true">
              U<span>.</span>V
            </div>
            <div className="scribble" aria-hidden="true">
              MERN
              <br />
              developer
            </div>
          </div>
        </section>

        <TechMarquee />

        <section className="about shell section reveal" id="about">
          <div className="section-kicker">
            <span>01</span>
            <span>About me</span>
          </div>
          <div className="about-grid">
            <h2>
              Curious by nature.
              <br />
              <span>Precise by craft.</span>
            </h2>
            <div className="about-copy">
              <p className="large-copy">
                I care about the details that make software feel good to use —
                from a clear interface to a fast, reliable API behind it.
              </p>
              <p>
                As a motivated BSc IT student, I&apos;m building a strong
                foundation across frontend and backend development. I like
                learning in public, solving problems with a team, and shipping
                work that is both useful and easy to understand.
              </p>
              <a className="text-link" href="#contact">
                A little more about me <Arrow />
              </a>
            </div>
          </div>
        </section>

        <section className="work section reveal" id="work">
          <div className="shell">
            <div className="section-kicker">
              <span>02</span>
              <span>Selected work</span>
            </div>
            <div className="work-heading">
              <h2>
                One project.
                <br />
                <em>Many moving parts.</em>
              </h2>
              <p>
                A full-stack recommendation experience built as my final year
                project.
              </p>
            </div>
            <article className="project-card">
              <a
                className="project-visual"
                href="https://vehicle-recom-sys.onrender.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Open Vehicle Recommendation System live demo"
              >
                <div className="visual-window" aria-hidden="true">
                  <div className="window-bar">
                    <i />
                    <i />
                    <i />
                    <span>vehicle-recom-sys.onrender.com</span>
                  </div>
                  <div className="visual-content">
                    <span className="mini-label">Find your next</span>
                    <strong>
                      perfect ride<span>.</span>
                    </strong>
                    <div className="fake-search">
                      <span>Budget, fuel type, seating...</span>
                      <b>⌕</b>
                    </div>
                    <div className="fake-stats">
                      <span>
                        <b>01</b> preferences
                      </span>
                      <span>
                        <b>02</b> smart match
                      </span>
                    </div>
                  </div>
                </div>
              </a>

              <div className="project-info">
                <div className="project-number">
                  01 <span>/ 01</span>
                </div>
                <h3>Vehicle Recommendation System</h3>
                <p>
                  A responsive MERN application that recommends vehicles based
                  on user preferences, with dynamic filtering, search,
                  category-based recommendations, and secure backend APIs.
                </p>
                <ul className="project-highlights">
                  {projectHighlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul className="tag-row" aria-label="Technologies used">
                  {projectTags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="project-footer">
                  <span>Final year project · 2026</span>
                  <div className="project-links">
                    <a
                      href="https://vehicle-recom-sys.onrender.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo <Arrow />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="skills shell section reveal" id="skills">
          <div className="section-kicker">
            <span>03</span>
            <span>Toolkit</span>
          </div>
          <div className="skills-grid">
            <h2>
              Tools I use
              <br />
              <em>to make things work.</em>
            </h2>
            <ul className="skill-list" aria-label="Technical skills">
              {skills.map((skill, index) => (
                <li className="skill" key={skill}>
                  <span>{padIndex(index)}</span>
                  <strong>{skill}</strong>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="learning section reveal">
          <div className="shell learning-grid">
            <div>
              <div className="section-kicker">
                <span>04</span>
                <span>Always learning</span>
              </div>
              <h2>
                Keep moving
                <br />
                <em>forward.</em>
              </h2>
            </div>
            <ul className="learning-list" aria-label="Current focus areas">
              {learning.map((item, index) => (
                <li className="learning-item" key={item}>
                  <span>{padIndex(index)}</span>
                  <p>{item}</p>
                  <b aria-hidden="true">↗</b>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact shell section reveal" id="contact">
          <div className="contact-panel">
            <div className="section-kicker">
              <span>05</span>
              <span>Start a conversation</span>
            </div>
            <h2>
              Have a good idea?
              <br />
              <em>Let&apos;s make it real.</em>
            </h2>
            <div className="contact-actions">
              <a
                className="contact-email"
                href="mailto:uttamvishwakarma096@gmail.com"
              >
                uttamvishwakarma096@gmail.com <Arrow />
              </a>
              <div className="contact-buttons">
                <CopyEmailButton email="uttamvishwakarma096@gmail.com" />
                <a
                  className="contact-alt-link"
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=uttamvishwakarma096@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Gmail <Arrow />
                </a>
              </div>
            </div>
            <div className="contact-bottom">
              <span>Open to entry-level software &amp; web development roles</span>
              <a
                href="https://github.com/UttamVishwakarma096"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <Arrow />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer shell">
        <span>© 2026 Uttam Vishwakarma</span>
        <span>Designed &amp; built with intention</span>
        <a href="#top">Back to top ↑</a>
      </footer>

      <ScrollRevealObserver />
    </>
  );
}
