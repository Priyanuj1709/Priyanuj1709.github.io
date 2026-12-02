import { Link } from "react-router";
import "./NotFound.css";

export default function NotFound() {
  return (
    <>
      <title>Page not found | Priyanuj Choudhury</title>

      <section className="card not-found">
        <span className="not-found-code">404</span>
        <h1 className="not-found-title">This page doesn't exist.</h1>
        <p className="not-found-text">
          The link may be broken, or the page may have moved. Try one of these instead:
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">Home</Link>
          <Link to="/projects" className="btn">Projects</Link>
          <Link to="/contact" className="btn">Get in touch</Link>
        </div>
      </section>
    </>
  );
}