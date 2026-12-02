import { Fragment } from "react";
import { Link } from "react-router";
import { contact } from "../data/contact.js";
import "./Hero.css";

const HEADLINE = "Hi, I'm Priyanuj. I build practical LLM applications.";

export default function Hero() {
  const words = HEADLINE.split(" "); // ["Hi,", "I'm", "Priyanuj.", ...]

  return (
    <section className="card hero">
      <span className="badge-ok">● Open to AI roles · UK &amp; Mumbai</span>

      <h1 className="hero-title">
        {/* Screen readers read this normal sentence... */}
        <span className="sr-only">{HEADLINE}</span>

        {/* ...while everyone else sees the words animate in one by one */}
        <span aria-hidden="true">
          {words.map((word, i) => (
            <Fragment key={i}>
              <span className="hero-word" style={{ animationDelay: `${0.25 + i * 0.12}s` }}>
                {word}
              </span>{" "}
            </Fragment>
          ))}
        </span>
      </h1>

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