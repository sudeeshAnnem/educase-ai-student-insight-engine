// Initializes Groq LLM client used for AI insights and query interpretation

const Groq = require("groq-sdk");
const logger = require("../utils/logger");

// warn if API key is missing
if (!process.env.GROQ_API_KEY) {
  logger.log("GROQ_API_KEY not set. AI features may not work.");
}

// create Groq client instance
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

logger.log("Groq LLM client initialized");

module.exports = groq;