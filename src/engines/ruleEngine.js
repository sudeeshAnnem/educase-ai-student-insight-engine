const logger = require("../utils/logger");

// Simple rule engine that flags potential issues
// based on attendance, homework completion, and exam trends
function generateRuleInsights(summary) {

  logger.log("Running rule engine");

  const insights = [];
  let riskLevel = "low";

  // Check attendance percentage
  if (summary.attendance < 70) {
    insights.push("Attendance below acceptable threshold");
    riskLevel = "medium";
  }

  // Check homework completion rate
  if (summary.homework < 60) {
    insights.push("Homework completion below average");
    riskLevel = "medium";
  }

  // Detect declining exam trend
  if (summary.examTrend === "declining") {
    insights.push("Exam scores declining recently");
    riskLevel = "high";
  }

  logger.log("Rule engine completed");

  return {
    riskLevel,
    insights
  };

}

module.exports = {
  generateRuleInsights
};