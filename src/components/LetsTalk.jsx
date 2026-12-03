import { Link } from "react-router";
import { contact } from "../data/contact.js";
import CopyEmailButton from "./CopyEmailButton.jsx";
import "./LetsTalk.css";

export default function LetsTalk() {
  return (
    <section className="card lets-talk">
      <h2 className="lets-talk-title">Let's talk.</h2>
      <div className="lets-talk-links">
        <Link to="/contact" className="btn btn-primary">Send a message</Link>
        <CopyEmailButton />
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn">LinkedIn ↗</a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer" className="btn">GitHub ↗</a>
      </div>
    </section>
  );
}