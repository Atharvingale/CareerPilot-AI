const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const skillSignals = {
  frontend: ["react", "javascript", "typescript", "html", "css", "redux", "vite"],
  backend: ["node", "express", "mongodb", "postgres", "mysql", "api", "rest"],
  ai: ["python", "machine learning", "tensorflow", "pytorch", "nlp", "data"],
  cloud: ["aws", "azure", "docker", "kubernetes", "ci/cd", "devops"],
  soft: ["leadership", "communication", "collaboration", "ownership"],
};

const roleSkillMap = {
  "Frontend Developer": ["React", "TypeScript", "Responsive UI", "Accessibility", "Testing"],
  "Backend Developer": ["Node.js", "REST APIs", "Databases", "Authentication", "System Design"],
  "Data Analyst": ["SQL", "Python", "Dashboards", "Statistics", "Business Metrics"],
  "AI/ML Engineer": ["Python", "Machine Learning", "NLP", "Model Evaluation", "MLOps"],
  "Full Stack Developer": ["React", "Node.js", "Databases", "API Design", "Deployment"],
};

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function countMatches(text, terms) {
  const lower = text.toLowerCase();
  return terms.filter((term) => lower.includes(term.toLowerCase()));
}

export function createLocalResumeAnalysis({ resumeText = "", targetRole = "Full Stack Developer" }) {
  const words = resumeText.trim().split(/\s+/).filter(Boolean).length;
  const lower = resumeText.toLowerCase();
  const hasContact = /@|linkedin|github|phone|mobile/.test(lower);
  const hasProjects = /project|built|developed|implemented|deployed/.test(lower);
  const hasMetrics = /\d+%|\d+\+|\d+x|reduced|increased|improved|optimized/.test(lower);
  const hasEducation = /education|degree|university|college|bachelor|master/.test(lower);
  const hasExperience = /experience|intern|work|freelance|volunteer/.test(lower);
  const matchedSkills = Object.values(skillSignals).flatMap((terms) => countMatches(lower, terms));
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
    matchedSkills: [...new Set(matchedSkills)].slice(0, 10),
    missingSkills: missingSkills.slice(0, 5),
    strengths: [
      hasProjects ? "Project work is visible and can be used for technical storytelling." : "The resume has enough starter material to shape into a stronger profile.",
      hasContact ? "Contact and profile signals are easy for recruiters to find." : "Core candidate details can be consolidated into a sharper header.",
      hasMetrics ? "Impact metrics are present, which improves credibility." : "Achievements can become stronger with numbers and outcomes.",
    ],
    improvements: [
      hasMetrics ? "Add one business or user outcome to each major project." : "Quantify project outcomes with speed, scale, accuracy, users, or ranking gains.",
      missingSkills.length ? `Add evidence for ${missingSkills.slice(0, 3).join(", ")} if relevant to the role.` : "Group role-critical skills into a concise technical skills section.",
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

export async function analyzeResume(payload) {
  try {
    return await request("/resume/analyze", {
      body: JSON.stringify(payload),
      method: "POST",
    });
  } catch {
    return createLocalResumeAnalysis(payload);
  }
}

export function createLocalQuestions({ targetRole = "Full Stack Developer", skills = "", projects = "" }) {
  const skillList = skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean)
    .slice(0, 4);
  const primarySkill = skillList[0] || "your strongest technical skill";
  const projectCue = projects || "your most relevant project";

  return {
    questions: [
      {
        id: "t1",
        type: "Technical",
        prompt: `Explain how you would design a reliable feature for a ${targetRole} role using ${primarySkill}.`,
      },
      {
        id: "t2",
        type: "Technical",
        prompt: "Walk through a bug you would expect in this system and how you would isolate it.",
      },
      {
        id: "p1",
        type: "Project",
        prompt: `Tell me about ${projectCue}. What was the hardest technical decision and why?`,
      },
      {
        id: "h1",
        type: "HR",
        prompt: "Describe a time you received critical feedback and changed your approach.",
      },
      {
        id: "h2",
        type: "HR",
        prompt: `Why are you targeting ${targetRole}, and what makes you ready for an entry-level role?`,
      },
    ],
  };
}

export async function generateInterviewQuestions(payload) {
  try {
    return await request("/interview/questions", {
      body: JSON.stringify(payload),
      method: "POST",
    });
  } catch {
    return createLocalQuestions(payload);
  }
}

export async function reviewInterviewAnswers(payload) {
  try {
    return await request("/interview/feedback", {
      body: JSON.stringify(payload),
      method: "POST",
    });
  } catch {
    const answered = payload.answers.filter((item) => item.answer.trim().length > 30).length;
    const score = clamp(52 + answered * 9);

    return {
      score,
      confidence: clamp(score - 4),
      structure: clamp(score + 3),
      feedback: [
        "Open with the direct answer before adding context.",
        "Use project metrics, tradeoffs, and ownership signals to make answers memorable.",
        "Close each answer with what you learned or how you would improve it now.",
      ],
    };
  }
}

export async function getProgressSummary() {
  try {
    return await request("/users/progress");
  } catch {
    return {
      resumeScore: 76,
      interviewScore: 69,
      roadmapProgress: 58,
      completedMocks: 3,
      weeklyActivity: [42, 55, 61, 73],
      focusAreas: ["System design basics", "Quantified resume bullets", "Behavioral examples"],
    };
  }
}
