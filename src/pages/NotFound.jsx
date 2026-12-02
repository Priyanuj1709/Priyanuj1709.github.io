import { Link } from "react-router";

export default function NotFound() {
  return (
    <section>
      <h1>Page not found</h1>
      <p>That page doesn't exist.</p>
      <Link to="/">Back to home</Link>
    </section>
  );
}