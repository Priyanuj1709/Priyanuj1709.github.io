import "./HowIWork.css";

const steps = [
  { title: "Find the use case", desc: "Start from the business problem and where AI could actually save time or money." },
  { title: "Build a prototype", desc: "A working proof of concept — local or API-based — on realistic data." },
  { title: "Evaluate honestly", desc: "Benchmark against simpler options, test on real-world inputs, check for failure modes." },
  { title: "Recommend", desc: "Weigh accuracy, speed and running cost, then give a clear deployment plan." },
];

export default function HowIWork() {
  return (
    <section className="card how">
      <div className="how-head">
        <span className="section-label">How I work</span>
        <h2 className="how-title">From business problem to a recommendation you can act on.</h2>
      </div>

      <ol className="how-steps">
        {steps.map((step, i) => (
          <li key={step.title} className="how-step">
            {/* padStart turns 1 into "01" */}
            <span className="how-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="how-step-title">{step.title}</span>
            <span className="how-step-desc">{step.desc}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}