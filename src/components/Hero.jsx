import { Link } from "react-router";
import { contact } from "../data/contact.js";
import AnimatedHeading from "./AnimatedHeading.jsx";
import "./Hero.css";

const HEADLINE = "Hi, I'm Priyanuj. I build practical LLM applications.";

export default function Hero() {
  return (
    <section className="card hero">
      <span className="badge-ok">● Open to AI roles · UK &amp; Mumbai</span>

      {/* Word-by-word headline, now from the reusable component */}
      <AnimatedHeading text={HEADLINE} className="hero-title" />

      <p className="hero-summary">
        MSc AI graduate (University of York) who benchmarks, builds and evaluates AI
        solutions — and weighs performance against cost to recommend what's worth deploying.
      </p>

      <div className="hero-meta">
        <span className="highlight-badge">
          <span className="dot" />
          <span className="hero-meta-label">Previously</span>
          <strong>Software Intern · Reliance Jio</strong>
        </span>
        <span>
          MSc AI · <strong>University of York</strong>
        </span>
      </div>

      <div className="hero-actions">
        <Link to="/projects" className="btn btn-primary">View projects</Link>
        <a href={contact.cv} download className="btn">Download CV ↓</a>
      </div>
    </section>
  );
}