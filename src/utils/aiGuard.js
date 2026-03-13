// Basic guard to ensure AI response structure is valid
// Prevents malformed or unexpected outputs from LLM

function sanitizeAIResponse(aiOutput) {

  if (!aiOutput) {
    return {
      risk_level: "unknown",
      insights: ["AI response unavailable"]
    };
  }

  if (!aiOutput.insights || !Array.isArray(aiOutput.insights)) {
    return {
      risk_level: "unknown",
      insights: ["Invalid AI output"]
    };
  }

  return aiOutput;

}

module.exports = {
  sanitizeAIResponse
};