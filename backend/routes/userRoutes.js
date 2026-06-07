const express = require("express");

const router = express.Router();

router.get("/progress", (req, res) => {
  res.json({
    resumeScore: 76,
    interviewScore: 69,
    roadmapProgress: 58,
    completedMocks: 3,
    weeklyActivity: [42, 55, 61, 73],
    focusAreas: ["System design basics", "Quantified resume bullets", "Behavioral examples"],
  });
});

router.post("/profile", (req, res) => {
  res.status(201).json({
    message: "Profile saved",
    profile: req.body,
  });
});

module.exports = router;
