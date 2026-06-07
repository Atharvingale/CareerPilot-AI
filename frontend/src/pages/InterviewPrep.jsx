import React from "react";
import { useState } from "react";
import { generateInterviewQuestions, reviewInterviewAnswers } from "../services/api.js";

const roleOptions = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Data Analyst",
  "AI/ML Engineer",
];

function InterviewPrep() {
  const [targetRole, setTargetRole] = useState("Full Stack Developer");
  const [skills, setSkills] = useState("React, Node.js, MongoDB");
  const [projects, setProjects] = useState("CareerPilot AI resume analyzer");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);

  async function handleGenerate(event) {
    event.preventDefault();
    setIsGenerating(true);
    setFeedback(null);

    const result = await generateInterviewQuestions({ targetRole, skills, projects });
    setQuestions(result.questions);
    setAnswers({});
    setIsGenerating(false);
  }

  async function handleReview() {
    setIsReviewing(true);

    const result = await reviewInterviewAnswers({
      answers: questions.map((question) => ({
        ...question,
        answer: answers[question.id] || "",
      })),
      targetRole,
    });

    setFeedback(result);
    setIsReviewing(false);
  }

  return (
    <div className="page-stack">
      <section className="page-header">
        <p className="eyebrow">Interview coach</p>
        <h1>Mock Interview Prep</h1>
        <p>Generate technical, project-based, and HR questions from your target role and profile.</p>
      </section>

      <section className="split-workspace">
        <form className="tool-panel form-panel" onSubmit={handleGenerate}>
          <label>
            Target role
            <select value={targetRole} onChange={(event) => setTargetRole(event.target.value)}>
              {roleOptions.map((role) => (
                <option key={role}>{role}</option>
              ))}
            </select>
          </label>

          <label>
            Skills
            <input onChange={(event) => setSkills(event.target.value)} value={skills} />
          </label>

          <label>
            Project focus
            <input onChange={(event) => setProjects(event.target.value)} value={projects} />
          </label>

          <button className="btn primary" disabled={isGenerating} type="submit">
            {isGenerating ? "Generating..." : "Generate mock interview"}
          </button>
        </form>

        <div className="interview-board">
          {questions.length ? (
            <>
              <div className="question-list">
                {questions.map((question, index) => (
                  <article className="question-item" key={question.id}>
                    <div className="question-meta">
                      <span>{question.type}</span>
                      <strong>Q{index + 1}</strong>
                    </div>
                    <p>{question.prompt}</p>
                    <textarea
                      onChange={(event) =>
                        setAnswers((current) => ({ ...current, [question.id]: event.target.value }))
                      }
                      placeholder="Draft your answer"
                      value={answers[question.id] || ""}
                    />
                  </article>
                ))}
              </div>

              <button className="btn secondary wide" disabled={isReviewing} onClick={handleReview} type="button">
                {isReviewing ? "Reviewing..." : "Review answers"}
              </button>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-visual interview" />
              <h2>Your mock interview is ready to be generated</h2>
              <p>Questions will adapt to the role, skills, and project context you enter.</p>
            </div>
          )}
        </div>
      </section>

      {feedback && (
        <section className="feedback-panel">
          <div className="feedback-score">
            <strong>{feedback.score}</strong>
            <span>interview score</span>
          </div>
          <ScorePill label="Confidence" value={feedback.confidence} />
          <ScorePill label="Structure" value={feedback.structure} />
          <div className="feedback-notes">
            <h2>Coach feedback</h2>
            <ul>
              {feedback.feedback.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}

function ScorePill({ label, value }) {
  return (
    <div className="score-pill">
      <span>{label}</span>
      <strong>{value}%</strong>
    </div>
  );
}

export default InterviewPrep;
