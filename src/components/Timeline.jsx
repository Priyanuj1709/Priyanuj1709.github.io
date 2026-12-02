import "./Timeline.css";

// A list of jobs: date on the left, role and details on the right.
// variant="main" gives the orange date bar and bigger titles; "quiet" is plainer.
export default function Timeline({ jobs, variant = "main" }) {
  return (
    <ol className={`timeline timeline-${variant}`}>
      {jobs.map((job) => (
        <li key={job.role} className="timeline-item">
          <span className="timeline-when">{job.when}</span>
          <div className="timeline-text">
            <h3 className="timeline-role">{job.role}</h3>
            <p className="timeline-detail">{job.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}