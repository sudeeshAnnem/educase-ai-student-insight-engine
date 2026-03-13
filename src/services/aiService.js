const logger = require("../utils/logger");
const groq = require("../config/llm");

// Calls the LLM to generate insights from summarized student data
async function generateAIInsights(summary) {

  const prompt = `
You are an AI assistant analyzing student academic performance.

Student Summary:
Attendance Rate: ${summary.attendance}%
Homework Completion: ${summary.homework}%
Exam Trend: ${summary.examTrend}

Generate insights for teachers.

Return STRICT JSON format only:

{
 "risk_level": "low | medium | high",
 "insights": []
}
`;

  try {

    logger.log("Calling LLM for student insights");

    const response = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        { role: "user", content: prompt }
      ]
    });

    const content = response.choices[0].message.content;

    // Sometimes LLMs return text before/after JSON
    const jsonStart = content.indexOf("{");
    const jsonEnd = content.lastIndexOf("}") + 1;

    const cleanJSON = content.slice(jsonStart, jsonEnd);

    return JSON.parse(cleanJSON);

  } catch (err) {

    logger.error("AI insight generation failed:", err.message);

    // fallback response if AI fails
    return {
      risk_level: "medium",
      insights: ["AI service unavailable, using rule-based insights"]
    };

  }

}


// Interprets teacher's natural language query
async function interpretQuery(question) {

  const prompt = `
You are an AI assistant for a school ERP system.

Interpret the teacher's question and return structured JSON.

Teacher Question:
"${question}"

Return JSON only in this format:

{
 "intent": "",
 "subject": "",
 "condition": ""
}

Example:

Question: "Which students have poor math performance?"

Response:

{
 "intent": "find_students",
 "subject": "math",
 "condition": "low_performance"
}
`;

  try {

    logger.log("Calling LLM to interpret teacher query");

    const response = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        { role: "user", content: prompt }
      ]
    });

    const content = response.choices[0].message.content;

    const jsonStart = content.indexOf("{");
    const jsonEnd = content.lastIndexOf("}") + 1;

    const cleanJSON = content.slice(jsonStart, jsonEnd);

    return JSON.parse(cleanJSON);

  } catch (err) {

    logger.error("Query interpretation failed:", err.message);

    return {
      intent: "unknown",
      subject: "",
      condition: ""
    };

  }

}

module.exports = {
  generateAIInsights,
  interpretQuery
};