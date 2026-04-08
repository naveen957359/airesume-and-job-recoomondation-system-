const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const auth = require('../middleware/auth');
const Resume = require('../models/Resume');
const Recommendation = require('../models/Recommendation');
const Job = require("../models/Job");
const JobService = require("../services/JobService");
const axios = require("axios");

const router = express.Router();

// @route   GET /api/jobs
// @desc    Search jobs by keyword and location (Database + Multi-platform aggregator)
// @access  Public
router.get("/", async (req, res) => {
    try {
        const { keyword, location } = req.query;
        let dbJobs = [];

        // 1. Search in local MongoDB Database
        try {
            const queryObj = {};
            if (keyword) queryObj.title = { $regex: keyword, $options: "i" };
            if (location) queryObj.location = { $regex: location, $options: "i" };
            
            if (mongoose.connection.readyState === 1) {
                dbJobs = await Job.find(queryObj).limit(10);
            }
        } catch (dbErr) {
            console.error("Local DB Search fail:", dbErr.message);
        }

        // 2. Fetch Aggregated Jobs (Adzuna + RapidAPI + Simulated Scrapers)
        const combinedQuery = `${keyword || "software"} in ${location || "India"}`;
        const aggregatedJobs = await JobService.getAggregatedJobs(combinedQuery, 12);

        // 3. Normalize all jobs to the frontend format
        const normalizedDbJobs = dbJobs.map(j => ({
            title: j.title,
            company: j.company,
            location: j.location,
            redirect_url: j.link,
            salary: "Competitive",
            source: "Platform Database"
        }));

        const normalizedApiJobs = aggregatedJobs.map(j => ({
            title: j.jobTitle,
            company: j.company,
            location: j.location,
            redirect_url: j.applyLink,
            salary: "Open Range",
            source: j.source
        }));

        // 4. Final results: Database first, then Aggregated
        res.json([...normalizedDbJobs, ...normalizedApiJobs]);
    } catch (error) {
        console.error("Aggregation Search Route Error:", error.message);
        res.status(500).json({ error: "Failed to fetch aggregated jobs" });
    }
});

const matchJobs = require("../utils/matchJobs");

// @route   GET /api/jobs/recommend
// @desc    Get ranked job recommendations based on user skills
// @access  Private
router.get('/recommend', auth, async (req, res) => {
    try {
        // 1. Fetch User Skills and Resume
        let skills = req.query.skills ? req.query.skills.split(",") : [];
        const resume = await Resume.findOne({ userId: req.user.id }).sort({ createdAt: -1 });

        if (skills.length === 0) {
            if (resume) {
                skills = resume.extractedSkills || [];
            }
        }

        if (!skills || skills.length === 0) {
            return res.status(400).json({ message: 'No skills found. Please upload a resume first.' });
        }

        // 2. Fetch Aggregated Jobs
        const query = skills.slice(0, 3).join(' ') || 'Software Engineer';
        const jobResults = await JobService.getAggregatedJobs(query, 12);
        
        // 3. Normalize jobs for AI matcher and frontend
        const normalizedJobs = jobResults.map(j => ({
            title: j.jobTitle,
            company: j.company,
            location: j.location,
            link: j.applyLink,
            source: j.source,
            requiredSkills: j.requiredSkills || []
        }));

        // 4. Run AI matching engine (Python Matcher)
        const { spawn } = require('child_process');
        const pythonProcess = spawn('python', [path.join(__dirname, '../matcher.py')]);

        let aiOutput = '';
        pythonProcess.stdout.on('data', (data) => { aiOutput += data.toString(); });
        pythonProcess.stderr.on('data', (data) => { console.error(`Matcher Error: ${data}`); });

        const resumeData = resume ? 
            (resume.resumeText + ' ' + (resume.extractedSkills || []).join(' ')) : 
            skills.join(' ');

        pythonProcess.stdin.write(JSON.stringify({
            resumeText: resumeData,
            jobs: normalizedJobs
        }));
        pythonProcess.stdin.end();

        pythonProcess.on('close', (code) => {
            try {
                const aiScores = JSON.parse(aiOutput || "[]");
                
                // Map AI scores back to jobs and sort
                const finalRankedJobs = normalizedJobs.map((job, idx) => {
                    const aiData = aiScores.find(s => s.index === idx) || { aiScore: 45 };
                    
                    // Skill matching logic for UI
                    const normalizedUserSkills = (skills || []).map(s => s.toLowerCase());
                    const jobTitle = job.title.toLowerCase();
                    const matchingSkills = normalizedUserSkills.filter(s => jobTitle.includes(s));
                    const missingSkills = normalizedUserSkills.filter(s => !jobTitle.includes(s));

                    return {
                        ...job,
                        matchScore: aiData.aiScore,
                        matchingSkills: matchingSkills.map(s => s.charAt(0).toUpperCase() + s.slice(1)),
                        missingSkills: missingSkills.map(s => s.charAt(0).toUpperCase() + s.slice(1))
                    };
                }).sort((a, b) => b.matchScore - a.matchScore);

                res.json({
                    userSkills: skills,
                    aiAnalysis: "TF-IDF + Cosine Similarity Active",
                    recommendations: finalRankedJobs
                });
            } catch (err) {
                console.error("AI Matcher Parse Error:", err.message);
                res.status(500).json({ message: 'Error in AI Matching Engine' });
            }
        });

    } catch (err) {
        console.error("Critical Recommendation Route Error:", err);
        res.status(500).json({ message: 'Server error fetching AI recommendations' });
    }
});

module.exports = router;
