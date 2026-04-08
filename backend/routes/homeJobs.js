const express = require("express");
const JobService = require("../services/JobService");

const router = express.Router();

// @route   GET /api/home-jobs
// @desc    Get latest jobs for the home page from multiple sources
// @access  Public
router.get("/", async (req, res) => {
    try {
        const query = req.query.query || "software developer";
        const jobs = await JobService.getAggregatedJobs(query, 8);
        
        // Map to a consistent format for the Home Page
        const formattedJobs = jobs.map(j => ({
            title: j.jobTitle,
            company: j.company,
            location: j.location,
            link: j.applyLink,
            source: j.source
        }));

        res.json(formattedJobs);
    } catch (error) {
        console.error("HomeJobs Route Error:", error.message);
        res.status(500).json({ error: "Error fetching home feed jobs" });
    }
});

module.exports = router;
