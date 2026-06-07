import React from "react";
import { useState } from "react";
import { analyzeResume } from "../services/api.js";

const roles = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Data Analyst",
  "AI/ML Engineer",
];

function ResumeUpload() {
  const [resumeText, setResumeText] = useState("");
  const [targetRole, setTargetRole] = useState("Full Stack Developer");
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    setResumeText(text);
  }

  async function handleAnalyze(event) {
    event.preventDefault();
    setError("");

    if (resumeText.trim().length < 40) {
      setError("Add more resume content before running the analysis.");
      return;
    }

    setIsLoading(true);
    const result = await analyzeResume({ resumeText, targetRole });
    setAnalysis(result);
    setIsLoading(false);
  }

  return (
    <div className="page-stack">
      <section className="page-header">
        <p className="eyebrow">Resume reviewer</p>
        <h1>Resume Analyzer</h1>
        <p>
          Check ATS readiness, role fit, missing skills, improvement areas, and a practical
          four-week roadmap.
        </p>
      </section>

      <section className="split-workspace">
        <form className="tool-panel form-panel" onSubmit={handleAnalyze}>
          <label>
            Target role
            <select value={targetRole} onChange={(event) => setTargetRole(event.target.value)}>
              {roles.map((role) => (
                <option key={role}>{role}</option>
              ))}
            </select>
          </label>

          <label>
            Resume file
            <input accept=".txt,.md,.csv" onChange={handleFile} type="file" />
          </label>

          <label>
            Resume text
            <textarea
              onChange={(event) => setResumeText(event.target.value)}
              placeholder="Paste resume text here"
              value={resumeText}
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button className="btn primary" disabled={isLoading} type="submit">
            {isLoading ? "Analyzing..." : "Analyze resume"}
          </button>
        </form>

        <div className="analysis-area">
          {analysis ? (
            <>
              <div className="score-board">
                <div className="score-dial">
                  <strong>{analysis.atsScore}</strong>
                  <span>ATS score</span>
                </div>
                <div className="score-list">
                  <ScoreRow label="Content" value={analysis.contentScore} />
                  <ScoreRow label="Skills" value={analysis.skillScore} />
                  <ScoreRow label="Clarity" value={analysis.clarityScore} />
                </div>
              </div>

              <div className="result-grid">
                <ResultList title="Strengths" items={analysis.strengths} />
                <ResultList title="Improvements" items={analysis.improvements} />
                <ResultList title="Missing skills" items={analysis.missingSkills} empty="No major gaps found." />
                <ResultList title="Matched keywords" items={analysis.matchedSkills} empty="No keywords detected yet." />
              </div>

              <div className="roadmap">
                <h2>Learning roadmap</h2>
                {analysis.roadmap.map((item) => (
                  <article className="roadmap-item" key={item.week}>
                    <span>{item.week}</span>
                    <div>
                      <strong>{item.focus}</strong>
                      <p>{item.action}</p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-visual" />
              <h2>Resume intelligence will appear here</h2>
              <p>Scores, missing skills, recruiter-focused edits, and a learning roadmap.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function ScoreRow({ label, value }) {
  return (
    <div className="score-row">
      <span>{label}</span>
      <div className="progress-track">
        <i style={{ width: `${value}%` }} />
      </div>
      <strong>{value}</strong>
    </div>
  );
}

function ResultList({ title, items, empty = "Nothing to show yet." }) {
  const values = items?.length ? items : [empty];

  return (
    <section className="result-list">
      <h2>{title}</h2>
      <ul>
        {values.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default ResumeUpload;
