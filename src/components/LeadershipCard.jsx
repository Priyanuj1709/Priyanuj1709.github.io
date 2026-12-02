import { Link } from "react-router";

export default function LeadershipCard({ className = "" }) {
  return (
    <section className={`card leadership ${className}`}>
      <span className="section-label">Leadership</span>
      <span className="leadership-num">200+</span>
      <p className="leadership-desc">
        volunteers led as Student Council General Secretary to deliver Nakshatra, a festival of
        6,000–8,000 attendees.
      </p>
      <Link to="/about" className="leadership-link">More about me →</Link>
    </section>
  );
}