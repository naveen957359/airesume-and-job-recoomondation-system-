/**
 * Opportunity Database containing various career-building activities.
 */
const opportunitiesDB = [
  {
    title: "MERN Stack Internships",
    skills: ["react", "node", "mongodb", "express", "javascript"],
    link: "https://unstop.com/internships?tabs=all&search=mern",
    type: "Internship",
    color: "bg-blue-600"
  },
  {
    title: "Frontend Developer Jobs",
    skills: ["react", "html", "css", "tailwind", "javascript"],
    link: "https://www.linkedin.com/jobs/search/?keywords=frontend%20developer",
    type: "Job",
    color: "bg-indigo-600"
  },
  {
    title: "Python & AI Hackathons",
    skills: ["python", "machine learning", "pytorch", "tensorflow", "ai"],
    link: "https://unstop.com/hackathons?tabs=all&search=ai",
    type: "Hackathon",
    color: "bg-purple-600"
  },
  {
    title: "Java Developer Competitions",
    skills: ["java", "spring boot", "sql", "dsa"],
    link: "https://unstop.com/competitions?tabs=all&search=java",
    type: "Competition",
    color: "bg-orange-600"
  },
  {
    title: "DevOps & Cloud Challenges",
    skills: ["docker", "kubernetes", "aws", "cloud", "linux"],
    link: "https://unstop.com/hackathons?tabs=all&search=devops",
    type: "Challenge",
    color: "bg-green-600"
  },
  {
    title: "Data Science Internships",
    skills: ["python", "sql", "pandas", "data analysis"],
    link: "https://unstop.com/internships?tabs=all&search=data%20science",
    type: "Internship",
    color: "bg-cyan-600"
  }
];

/**
 * Recommends opportunities based on user skills.
 * @param {Array} userSkills - Array of user's extracted skills.
 * @returns {Array} - Ranked and filtered opportunities.
 */
const recommendOpportunities = (userSkills) => {
  if (!userSkills || userSkills.length === 0) return [];

  const lowerSkills = userSkills.map(s => s.toLowerCase());

  return opportunitiesDB.map(item => {
    let matchScore = 0;
    const matchingSkills = [];

    item.skills.forEach(skill => {
      if (lowerSkills.includes(skill)) {
        matchScore++;
        matchingSkills.push(skill);
      }
    });

    return {
      ...item,
      matchScore,
      matchingSkills
    };
  })
  .filter(item => item.matchScore > 0)
  .sort((a, b) => b.matchScore - a.matchScore);
};

module.exports = recommendOpportunities;
