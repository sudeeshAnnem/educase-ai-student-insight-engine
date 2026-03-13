const insightService = require("./insightService");
const ruleEngine = require("../engines/ruleEngine");
const aiService = require("./aiService");
const aiGuard = require("../utils/aiGuard");
const logger = require("../utils/logger");

// Main orchestrator for student insight generation
// Combines rule-based analysis with AI insights
async function generateStudentInsights(data) {

    logger.log("Running student insight engine");

    // Step 1: preprocess raw student data
    const summary =
        insightService.preprocessStudentData(data);

    logger.log("Student data preprocessed");

    // Step 2: generate rule-based insights
    const ruleInsights =
        ruleEngine.generateRuleInsights(summary);

    logger.log("Rule engine insights generated");

    // Step 3: generate AI insights
    const aiInsights =
        await aiService.generateAIInsights(summary);

    logger.log("AI insights generated");

    // Step 4: sanitize AI response to avoid malformed output
    const safeAI =
        aiGuard.sanitizeAIResponse(aiInsights);

    // Step 5: combine rule insights + AI insights
    return {
        risk_level: safeAI.risk_level || ruleInsights.riskLevel,
        insights: [
            ...ruleInsights.insights,
            ...safeAI.insights
        ]
    };
}

module.exports = {
    generateStudentInsights
};