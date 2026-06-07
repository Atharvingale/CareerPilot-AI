import React from "react";
import { useEffect, useState } from "react";
import { getProgressSummary } from "../services/api.js";

function Dashboard() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    getProgressSummary().then(setSummary);
  }, []);

  const data = summary || {
    resumeScore: 0,
    interviewScore: 0,
    roadmapProgress: 0,
    completedMocks: 0,
    weeklyActivity: [0, 0, 0, 0],
    focusAreas: [],
  };

  return (
    <div className="page-stack">
      <section className="page-header">
        <p className="eyebrow">Progress tracker</p>
        <h1>Readiness Dashboard</h1>
        <p>Track resume quality, interview practice, learning progress, and weekly momentum.</p>
      </section>

      <section className="metric-grid">
        <DashboardMetric label="Resume score" value={data.resumeScore} suffix="%" tone="green" />
        <DashboardMetric label="Interview score" value={data.interviewScore} suffix="%" tone="amber" />
        <DashboardMetric label="Roadmap progress" value={data.roadmapProgress} suffix="%" tone="violet" />
        <DashboardMetric label="Mock interviews" value={data.completedMocks} suffix="" tone="teal" />
      </section>

      <section className="two-column">
        <div className="tool-panel">
          <div className="section-heading">
            <p className="eyebrow">Weekly activity</p>
            <h2>Practice trend</h2>
          </div>
          <div className="bar-chart" aria-label="Weekly practice trend">
            {data.weeklyActivity.map((value, index) => (
              <div className="bar-column" key={`${value}-${index}`}>
                <i style={{ height: `${value}%` }} />
                <span>W{index + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="tool-panel">
          <div className="section-heading">
            <p className="eyebrow">Focus areas</p>
            <h2>Recommended priorities</h2>
          </div>
          <ul className="task-list">
            {data.focusAreas.map((area) => (
              <li key={area}>
                <span className="status-dot amber" />
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

function DashboardMetric({ label, value, suffix, tone }) {
  return (
    <article className={`metric-card ${tone}`}>
      <span>{label}</span>
      <strong>
        {value}
        {suffix}
      </strong>
      <div className="mini-bar">
        <i style={{ width: `${suffix ? value : Math.min(value * 20, 100)}%` }} />
      </div>
    </article>
  );
}

export default Dashboard;
