import { useState } from "react";
import AnimatedHeading from "../components/AnimatedHeading.jsx";
import ProjectDetailCard from "../components/ProjectDetailCard.jsx";
import { projects, earlierWork } from "../data/projects.js";
import { contact } from "../data/contact.js";
import "./Projects.css";

// Build the filter list from the data: "All" plus each unique tag.
// new Set(...) removes duplicates, like Python's set().
const FILTERS = ["All", ...new Set(projects.map((p) => p.tag))];

export default function Projects() {
  // Which filter is selected. Starts on "All".
  const [filter, setFilter] = useState("All");

  const shown = filter === "All" ? projects : projects.filter((p) => p.tag === filter);

  // Counted from the data, so they update themselves when you add projects
  const stats = [
    { value: projects.length, label: "main projects" },
    { value: projects.filter((p) => p.hasCaseStudy).length, label: "case studies" },
    { value: earlierWork.length, label: "earlier builds" },
  ];

  return (
    <>
      <section className="card projects-head">
        <span className="section-label">Projects</span>
        <AnimatedHeading text="Things I've" highlight="built." className="projects-title" />
        <p className="projects-intro">LLM applications, model evaluations and simulations.</p>

        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`filter ${f === "All" ? "filter-all" : ""} ${filter === f ? "is-active" : ""}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      <section className="stats-bar">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
        <a href={contact.github} target="_blank" rel="noopener noreferrer"
          className="btn btn-primary btn-small">
          All code on GitHub ↗
        </a>
      </section>

      <div className="project-list">
        {shown.map((p) => (
          <ProjectDetailCard key={p.slug} project={p} />
        ))}
      </div>

      <section className="card earlier">
        <div className="earlier-head">
          <span className="bar" />
          <h2 className="earlier-title">Earlier work</h2>
          <p className="earlier-intro">Smaller projects from my degree and web development internships.</p>
        </div>
        <ul className="earlier-grid">
          {earlierWork.map((e) => (
            <li key={e.title}>
              <a href={e.url} target="_blank" rel="noopener noreferrer" className="earlier-item">
                <span className="earlier-item-title">{e.title} ↗</span>
                <span className="earlier-item-desc">{e.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}