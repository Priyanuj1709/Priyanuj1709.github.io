export default function Home() {
  return (
    <section className="card">
      <h1>Hi, I'm Priyanuj.</h1>
      <p style={{ color: "var(--muted)", marginTop: 12 }}>
        Testing the theme: this text should change colour when you switch.
      </p>
      <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
        <button className="btn btn-primary">Primary button</button>
        <button className="btn">Secondary button</button>
      </div>
    </section>
  );
}