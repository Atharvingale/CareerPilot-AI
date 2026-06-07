import { Link } from "react-router-dom";

const metrics = [
  { label: "Resume readiness", value: "76%", tone: "green" },
  { label: "Interview confidence", value: "69%", tone: "amber" },
  { label: "Roadmap progress", value: "58%", tone: "violet" },
];

const focusItems = [
  "Quantify project outcomes",
  "Practice behavioral answers",
  "Close backend API skill gap",
];

function Home() {
  return (
    <div className="page-stack">
      <section className="hero-workspace">
        <div className="hero-content">
          <p className="eyebrow">AI career mentor</p>
          <h1>CareerPilot AI</h1>
          <p className="hero-copy">
            Resume analysis, skill-gap planning, mock interviews, and progress tracking for
            students and entry-level job seekers.
          </p>

          <div className="action-row">
            <Link className="btn primary" to="/resume">
              Analyze resume
            </Link>
            <Link className="btn secondary" to="/interview">
              Start mock interview
            </Link>
          </div>
        </div>

        <div className="mentor-visual" aria-label="Career readiness overview">
          <img className="mentor-mark" src="/favicon.svg" alt="" />
          <div className="readiness-ring">
            <span>78</span>
            <small>ready score</small>
          </div>
          <div className="signal-list">
            <span>ATS fit</span>
            <span>Skill gaps</span>
            <span>Interview prep</span>
          </div>
        </div>
      </section>

      <section className="metric-grid" aria-label="Readiness metrics">
        {metrics.map((metric) => (
          <article className={`metric-card ${metric.tone}`} key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
            <div className="mini-bar">
              <i style={{ width: metric.value }} />
            </div>
          </article>
        ))}
      </section>

      <section className="two-column">
        <div className="tool-panel">
          <div className="section-heading">
            <p className="eyebrow">Next best actions</p>
            <h2>Today&apos;s career plan</h2>
          </div>
          <ul className="task-list">
            {focusItems.map((item) => (
              <li key={item}>
                <span className="status-dot" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="tool-panel accent-panel">
          <div className="section-heading">
            <p className="eyebrow">Placement workflow</p>
            <h2>From resume to interview room</h2>
          </div>
          <div className="workflow-strip">
            <span>Analyze</span>
            <span>Plan</span>
            <span>Practice</span>
            <span>Improve</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
