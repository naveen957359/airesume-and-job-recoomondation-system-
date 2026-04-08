/**
 * Ranks jobs based on how well they match user skills.
 * @param {Array} jobs - List of job objects.
 * @param {Array} userSkills - List of skill strings.
 * @returns {Array} - Ranked jobs with a matchScore.
 */
const matchJobs = (jobs, userSkills) => {
    if (!userSkills || userSkills.length === 0) return jobs.map(j => ({ ...j, matchScore: 0, matchingSkills: [], missingSkills: [] }));

    const normalizedUserSkills = userSkills.map(s => s.toLowerCase());

    return jobs.map(job => {
        const jobTitle = job.title.toLowerCase();
        
        // Find which user skills overlap with the job title
        const matchingSkills = normalizedUserSkills.filter(skill => 
            jobTitle.includes(skill)
        );
        
        // Skills from user that are NOT in the title (simplified missing skills check)
        const missingSkills = normalizedUserSkills.filter(skill => 
            !jobTitle.includes(skill)
        );

        // Calculate a score: 
        // 1. Base score from title matches
        // 2. Normalize to a 0-100 scale (at least for display)
        let matchScore = 0;
        if (normalizedUserSkills.length > 0) {
          matchScore = Math.round((matchingSkills.length / normalizedUserSkills.length) * 100);
        }

        // Boost if there are many matches
        if (matchingSkills.length > 2) matchScore = Math.min(100, matchScore + 10);

        return {
            ...job,
            jobTitle: job.title, // Map correctly for frontend
            matchScore: matchScore,
            matchingSkills: matchingSkills.map(s => s.charAt(0).toUpperCase() + s.slice(1)), 
            missingSkills: missingSkills.map(s => s.charAt(0).toUpperCase() + s.slice(1))
        };
    }).sort((a, b) => b.matchScore - a.matchScore);
};

module.exports = matchJobs;
