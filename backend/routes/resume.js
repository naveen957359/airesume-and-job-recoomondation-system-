const express = require('express');
const multer = require('multer');
const auth = require('../middleware/auth');
const Resume = require('../models/Resume');
const User = require('../models/User');

const router = express.Router();

const { exec } = require("child_process");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = path.join(__dirname, "../uploads");
        if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});
const upload = multer({ storage: storage });

// @route   POST /api/resume/upload
// @desc    Upload resume and extract skills using Python AI
// @access  Private
router.post('/upload', auth, upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No resume file uploaded' });
        }

        const filePath = req.file.path;
        console.log(`--- Processing Resume with Python: ${filePath} ---`);

        // Execute Python parser
        exec(`python "${path.join(__dirname, "../parser.py")}" "${filePath}"`, async (err, stdout, stderr) => {
            // Clean up: delete file after processing
            setTimeout(() => {
                if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
            }, 2000);

            if (err) {
                console.error("Python Parser Error:", stderr);
                return res.status(500).json({ message: "Error parsing resume with AI" });
            }

            try {
                const extractedSkills = JSON.parse(stdout || "[]");
                
                // Save to Database
                const newResume = new Resume({
                    userId: req.user.id,
                    resumeText: `PDF Parsed via AI: ${req.file.originalname}`,
                    extractedSkills: extractedSkills
                });

                await newResume.save();
                await User.findByIdAndUpdate(req.user.id, { resumeId: newResume._id });

                res.json({
                    message: "Resume analyzed successfully with Python AI",
                    skills: extractedSkills
                });
            } catch (jsParseError) {
                console.error("JSON Parse Error on Python output:", stdout);
                res.status(500).json({ message: "Failed to read AI output" });
            }
        });

    } catch (err) {
        console.error('!!! SERVER ERROR IN RESUME UPLOAD !!!');
        console.error(err);
        res.status(500).json({ message: 'Server error processing resume', error: err.message });
    }
});

router.get('/', auth, async (req, res) => {
    try {
        const resume = await Resume.findOne({ userId: req.user.id }).sort({ createdAt: -1 });
        if (!resume) return res.status(404).json({ message: 'No resume found' });
        res.json(resume);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
