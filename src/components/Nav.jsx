import { Link, NavLink } from "react-router";

export default function Nav() {
  return (
    <nav className="nav">
      <Link to="/" className="nav-name">Priyanuj</Link>
      <div className="nav-links">
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact" className="nav-cta">Get in touch</NavLink>
      </div>
    </nav>
  );
}