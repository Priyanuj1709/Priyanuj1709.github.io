import { Link, NavLink } from "react-router";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Nav() {
  return (
    <nav className="nav">
      <Link to="/" className="nav-name">Priyanuj Choudhury</Link>
      <div className="nav-links">
        <NavLink to="/projects" className="nav-link">Projects</NavLink>
        <NavLink to="/about" className="nav-link">About</NavLink>
        <ThemeToggle />
        <Link to="/contact" className="btn btn-primary btn-small">Get in touch</Link>
      </div>
    </nav>
  );
}