const express = require("express");

const router = express.Router();

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

router.post("/questions", (req, res) => {
  const {
    targetRole = "Full Stack Developer",
    skills = "",
    projects = "your most relevant project",
  } = req.body;

  const skillList = skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean)
    .slice(0, 4);
  const primarySkill = skillList[0] || "your strongest technical skill";
  const projectCue = projects || "your most relevant project";

  res.json({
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
  });
});

router.post("/feedback", (req, res) => {
  const { answers = [] } = req.body;
  const answered = answers.filter((item) => item.answer && item.answer.trim().length > 30).length;
  const detailedAnswers = answers.filter((item) => item.answer && item.answer.trim().length > 120).length;
  const score = clamp(52 + answered * 7 + detailedAnswers * 4);

  res.json({
    score,
    confidence: clamp(score - 4),
    structure: clamp(score + 3),
    feedback: [
      "Open with the direct answer before adding context.",
      "Use project metrics, tradeoffs, and ownership signals to make answers memorable.",
      "Close each answer with what you learned or how you would improve it now.",
    ],
  });
});

module.exports = router;
