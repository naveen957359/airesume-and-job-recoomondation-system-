const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    jobTitle: { type: String, required: true },
    company: { type: String },
    location: { type: String },
    source: { type: String },
    matchScore: { type: Number, required: true },
    applyLink: { type: String },
    missingSkills: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Recommendation', recommendationSchema);
