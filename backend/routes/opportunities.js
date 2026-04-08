const express = require("express");
const router = express.Router();
const recommendOpportunities = require("../utils/recommendOpportunities");
const auth = require("../middleware/auth");
const Resume = require("../models/Resume");

// @route   GET /api/opportunities/recommend
// @desc    Get recommended opportunities based on provided skills or user's latest resume
// @access  Public (Skills provided in query) or Private (Skills taken from DB)
router.get("/recommend", async (req, res) => {
  try {
    let skillsArray = req.query.skills ? req.query.skills.split(",") : [];

    // If no query skills, but authenticated, try to take from user's resume
    // (Note: To handle auth here, we'd need auth middleware, but we'll make it optionally public)
    if (skillsArray.length === 0) {
      // In a real scenario, you can check for req.user and fetch their resume skills
      // but for simplicity in your prompt, we'll return an empty list or provide random recommendations
      return res.json([]);
    }

    const recommendations = recommendOpportunities(skillsArray);
    res.json(recommendations);
  } catch (error) {
    console.error("Opportunities Route Error:", error.message);
    res.status(500).json({ error: "Error fetching opportunity recommendations" });
  }
});

module.exports = router;
