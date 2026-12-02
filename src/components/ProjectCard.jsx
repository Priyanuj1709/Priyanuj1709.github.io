import { Link } from "react-router";
import "./ProjectCard.css";

// "props" are the inputs a component receives, like function arguments.
// Here: which project to show, and an optional extra class for positioning.
export default function ProjectCard({ project, className = "" }) {
  // Projects with a case study link to it; others go to the Projects page
  const linkTo = project.hasCaseStudy ? `/projects/${project.slug}` : "/projects";
  const homeMetrics = project.metrics.filter((m) => m.home);

  return (
    <Link to={linkTo} className={`card project-card ${className}`}>
      <span className="chip">{project.kind}</span>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-summary">{project.summary}</p>

      {/* Only show the numbers row if this project has numbers */}
      {homeMetrics.length > 0 && (
        <div className="metrics">
          {homeMetrics.map((m) => (
            <span key={m.label} className="metric">
              <strong>{m.value}</strong> {m.label}
            </span>
          ))}
        </div>
      )}

      <span className="project-stack">{project.stack.join(" · ")}</span>
    </Link>
  );
}