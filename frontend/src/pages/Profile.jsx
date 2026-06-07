import React from "react";
import { useMemo, useState } from "react";

function Profile() {
  const [profile, setProfile] = useState({
    name: "Student Candidate",
    education: "Final-year engineering student",
    targetRole: "Full Stack Developer",
    skills: "React, Node.js, MongoDB, JavaScript",
    goal: "Secure an entry-level software developer role",
  });

  const skillTags = useMemo(
    () =>
      profile.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    [profile.skills],
  );

  function updateProfile(field, value) {
    setProfile((current) => ({ ...current, [field]: value }));
  }

  return (
    <div className="page-stack">
      <section className="page-header">
        <p className="eyebrow">Career profile</p>
        <h1>Candidate Profile</h1>
        <p>Keep your role target, strengths, and preparation context in one place.</p>
      </section>

      <section className="split-workspace">
        <form className="tool-panel form-panel">
          <label>
            Name
            <input onChange={(event) => updateProfile("name", event.target.value)} value={profile.name} />
          </label>

          <label>
            Education
            <input onChange={(event) => updateProfile("education", event.target.value)} value={profile.education} />
          </label>

          <label>
            Target role
            <input onChange={(event) => updateProfile("targetRole", event.target.value)} value={profile.targetRole} />
          </label>

          <label>
            Skills
            <input onChange={(event) => updateProfile("skills", event.target.value)} value={profile.skills} />
          </label>

          <label>
            Career goal
            <textarea onChange={(event) => updateProfile("goal", event.target.value)} value={profile.goal} />
          </label>
        </form>

        <div className="profile-preview">
          <div className="profile-identity">
            <img src="/favicon.svg" alt="" />
            <div>
              <h2>{profile.name}</h2>
              <p>{profile.education}</p>
            </div>
          </div>

          <div className="profile-section">
            <span className="eyebrow">Target</span>
            <strong>{profile.targetRole}</strong>
            <p>{profile.goal}</p>
          </div>

          <div className="profile-section">
            <span className="eyebrow">Skills</span>
            <div className="tag-row">
              {skillTags.map((skill) => (
                <span className="tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="profile-section">
            <span className="eyebrow">Readiness signals</span>
            <div className="readiness-list">
              <span>Resume score ready for review</span>
              <span>Mock interview path available</span>
              <span>Roadmap can adapt to skill gaps</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Profile;
