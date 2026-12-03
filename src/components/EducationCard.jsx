import { Link } from "react-router";
import "./EducationCard.css";

export default function EducationCard({ className = "" }) {
  return (
    <section className={`edu-card ${className}`}>
      <span className="edu-label">Education</span>

      <div className="edu-row">
        <div className="edu-degree">
          <span className="edu-level"><span className="dot" />Postgraduate · 2024–2025</span>
          <h3 className="edu-title">MSc Artificial Intelligence</h3>
          <span className="edu-uni">University of York, UK</span>
          <Link to="/projects/bottleneck-simulator" className="edu-pill">Dissertation: Bottleneck Simulator →</Link>
        </div>

        <div className="edu-divider" />

        <div className="edu-degree">
          <span className="edu-level"><span className="dot" />Undergraduate · 2020–2024</span>
          <h3 className="edu-title">Bachelor of Engineering in Information Technology</h3>
          <span className="edu-uni">University of Mumbai, India</span>
          <span className="edu-pill">First Class · CGPA 8.81</span>
        </div>
      </div>
    </section>
  );
}