import { Link, useParams } from "react-router";
import AnimatedHeading from "../components/AnimatedHeading.jsx";
import NotFound from "./NotFound.jsx";
import { projects } from "../data/projects.js";
import { caseStudies } from "../data/caseStudies.js";
import "./CaseStudy.css";

export default function CaseStudy() {
  const { slug } = useParams();                        // e.g. "evaluation-lab"
  const project = projects.find((p) => p.slug === slug);
  const study = caseStudies[slug];

  // Unknown slug (like /projects/abc): show the "not found" page instead
  if (!project || !study) {
    return <NotFound />;
  }

  return (
    <>
      {/* React 19 moves this <title> into the browser tab automatically */}
      <title>{`${project.title} | Priyanuj Choudhury`}</title>

      <Link to="/projects" className="back-link">← All projects</Link>

      <section className="card cs-head">
        <span className="chip">{study.kind}</span>
        <AnimatedHeading text={project.title} className="cs-title" />
        <p className="cs-summary">{study.summary}</p>
        <div className="cs-head-actions">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              View code on GitHub ↗
            </a>
          )}
          <span className="cs-stack">{study.stack}</span>
        </div>
      </section>

      <div className="cs-stats">
        {study.stats.map((s) => (
          <div key={s.label} className="cs-stat">
            <span className="cs-stat-value">{s.value}</span>
            <span className="cs-stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {study.sections.map((section, i) => (
        <section key={section.heading} className="card cs-section">
          <div className="cs-section-head">
            <span className="cs-num">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="cs-section-title">{section.heading}</h2>
          </div>
          <div className="cs-section-body">
            {section.paras.map((p) => (
              <p key={p} className="cs-para">{p}</p>
            ))}
            {section.points.length > 0 && (
              <ul className="cs-points">
                {section.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      <section className="cs-takeaway">
        <span className="cs-takeaway-label">Key takeaway</span>
        <p className="cs-takeaway-text">{study.takeaway}</p>
      </section>

      <section className="card cs-cta">
        <h2 className="cs-cta-title">Want to talk about a project like this?</h2>
        <div className="cs-cta-actions">
          <Link to="/contact" className="btn btn-primary">Get in touch</Link>
          <Link to="/projects" className="btn">More projects</Link>
        </div>
      </section>
    </>
  );
}