const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// Routes
const authRoutes = require('./routes/auth');
const resumeRoutes = require('./routes/resume');
const jobsRoutes = require('./routes/jobs');
const homeJobsRoutes = require('./routes/homeJobs');
const opportunitiesRoutes = require('./routes/opportunities');

app.use('/api/auth', authRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/home-jobs', homeJobsRoutes);
app.use('/api/opportunities', opportunitiesRoutes);

const connectDB = require('./config/db');
connectDB();

console.log(`[STARTUP] ADZUNA_APP_ID detected as: "${process.env.ADZUNA_APP_ID}"`);

app.get('/', (req, res) => {
  res.send('AI Resume Job System API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
