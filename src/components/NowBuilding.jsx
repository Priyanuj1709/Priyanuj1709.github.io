import { Link } from "react-router";

export default function NowBuilding({ className = "" }) {
  return (
    <section className={`now-building ${className}`}>
      <div className="now-text">
        <span className="now-label">Now building</span>
        <h2 className="now-title">The AI consultant stack</h2>
        <p className="now-desc">
          A series of hands-on projects — RAG, agents, automation and local LLMs — shipped to GitHub as I go.
        </p>
      </div>
      <Link to="/projects" className="btn now-btn">See all projects →</Link>
    </section>
  );
}