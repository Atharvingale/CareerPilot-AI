const express = require("express");

const router = express.Router();

const roleSkillMap = {
  "Frontend Developer": ["React", "TypeScript", "Responsive UI", "Accessibility", "Testing"],
  "Backend Developer": ["Node.js", "REST APIs", "Databases", "Authentication", "System Design"],
  "Data Analyst": ["SQL", "Python", "Dashboards", "Statistics", "Business Metrics"],
  "AI/ML Engineer": ["Python", "Machine Learning", "NLP", "Model Evaluation", "MLOps"],
  "Full Stack Developer": ["React", "Node.js", "Databases", "API Design", "Deployment"],
};

const skillSignals = [
  "react",
  "javascript",
  "typescript",
  "html",
  "css",
  "node",
  "express",
  "mongodb",
  "postgres",
  "mysql",
  "api",
  "rest",
  "python",
  "machine learning",
  "tensorflow",
  "pytorch",
  "nlp",
  "data",
  "aws",
  "azure",
  "docker",
  "kubernetes",
  "ci/cd",
  "devops",
  "leadership",
  "communication",
  "collaboration",
  "ownership",
];

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function unique(values) {
  return [...new Set(values)];
}

function analyzeResume({ resumeText = "", targetRole = "Full Stack Developer" }) {
  const words = resumeText.trim().split(/\s+/).filter(Boolean).length;
  const lower = resumeText.toLowerCase();
  const hasContact = /@|linkedin|github|phone|mobile/.test(lower);
  const hasProjects = /project|built|developed|implemented|deployed/.test(lower);
  const hasMetrics = /\d+%|\d+\+|\d+x|reduced|increased|improved|optimized/.test(lower);
  const hasEducation = /education|degree|university|college|bachelor|master/.test(lower);
  const hasExperience = /experience|intern|work|freelance|volunteer/.test(lower);
  const matchedSkills = unique(skillSignals.filter((signal) => lower.includes(signal)));
  const recommended = roleSkillMap[targetRole] || roleSkillMap["Full Stack Developer"];
  const missingSkills = recommended.filter((skill) => !lower.includes(skill.toLowerCase().replace(".js", "")));

  const sectionScore = [hasContact, hasProjects, hasEducation, hasExperience].filter(Boolean).length * 12;
  const depthScore = clamp(words / 7, 12, 28);
  const keywordScore = clamp(matchedSkills.length * 7, 10, 32);
  const impactScore = hasMetrics ? 18 : 6;
  const atsScore = clamp(Math.round(sectionScore + depthScore + keywordScore + impactScore));

  return {
    atsScore,
    contentScore: clamp(atsScore + (hasProjects ? 6 : -6)),
    skillScore: clamp(58 + matchedSkills.length * 6 - missingSkills.length * 3),
    clarityScore: clamp(words > 120 ? 82 : 64),
    matchedSkills: matchedSkills.slice(0, 10),
    missingSkills: missingSkills.slice(0, 5),
    strengths: [
      hasProjects
        ? "Project work is visible and can be used for technical storytelling."
        : "The resume has enough starter material to shape into a stronger profile.",
      hasContact
        ? "Contact and profile signals are easy for recruiters to find."
        : "Core candidate details can be consolidated into a sharper header.",
      hasMetrics ? "Impact metrics are present, which improves credibility." : "Achievements can become stronger with numbers and outcomes.",
    ],
    improvements: [
      hasMetrics ? "Add one business or user outcome to each major project." : "Quantify project outcomes with speed, scale, accuracy, users, or ranking gains.",
      missingSkills.length
        ? `Add evidence for ${missingSkills.slice(0, 3).join(", ")} if relevant to the role.`
        : "Group role-critical skills into a concise technical skills section.",
      "Start bullets with action verbs and keep each one focused on problem, action, and result.",
    ],
    roadmap: [
      { week: "Week 1", focus: "Resume polish", action: "Rewrite top projects with measurable outcomes and ATS keywords." },
      { week: "Week 2", focus: "Skill gap closure", action: `Build one focused mini project using ${missingSkills[0] || recommended[0]}.` },
      { week: "Week 3", focus: "Interview stories", action: "Prepare STAR answers for teamwork, ownership, conflict, and learning moments." },
      { week: "Week 4", focus: "Mock interviews", action: "Complete two timed mock interviews and revise weak answers." },
    ],
  };
}

router.post("/analyze", (req, res) => {
  const { resumeText = "", targetRole = "Full Stack Developer" } = req.body;

  if (resumeText.trim().length < 40) {
    return res.status(400).json({ message: "Resume text must contain at least 40 characters." });
  }

  return res.json(analyzeResume({ resumeText, targetRole }));
});

module.exports = router;
