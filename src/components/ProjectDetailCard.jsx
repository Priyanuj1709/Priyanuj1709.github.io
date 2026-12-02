import { Link } from "react-router";
import "./ProjectDetailCard.css";

export default function ProjectDetailCard({ project }) {
  return (
    <article className="detail-card">
      <div className="detail-bar" />

      <div className="detail-body">
        <span className="chip">{project.kind}</span>
        <h2 className="detail-title">{project.title}</h2>
        <p className="detail-desc">{project.description}</p>

        {project.metrics.length > 0 && (
          <div className="metrics">
            {project.metrics.map((m) => (
              <span key={m.label} className="metric">
                <strong>{m.value}</strong> {m.label}
              </span>
            ))}
          </div>
        )}

        {project.result && <p className="detail-result">{project.result}</p>}

        <span className="detail-stack">{project.stack.join(" · ")}</span>

        <div className="detail-actions">
          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="btn btn-primary btn-small">
              GitHub ↗
            </a>
          ) : (
            <span className="detail-soon">Code coming soon</span>
          )}

          {project.hasCaseStudy && (
            <Link to={`/projects/${project.slug}`} className="btn btn-small">
              Read the case study →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}