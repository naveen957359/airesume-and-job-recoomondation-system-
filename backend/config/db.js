const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.error("MongoDB Connection Failed (IP Whitelist?):", error.message);
        console.warn("Server will continue running so mock data can still be served.");
    }
};

module.exports = connectDB;
