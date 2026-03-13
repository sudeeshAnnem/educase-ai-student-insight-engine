const Student = require("../models/studentModel");
const aiService = require("./aiService");
const logger = require("../utils/logger");

// handles teacher questions about student performance
async function handleQuery(question) {

  logger.log("Processing teacher query");

  // use AI to understand the question intent
  const interpretation = await aiService.interpretQuery(question);

  logger.log(`AI interpretation: ${JSON.stringify(interpretation)}`);

  if (interpretation.intent !== "find_students") {
    return { message: "Query not recognized" };
  }

  // normalize subject name (math -> Math)
  const subject =
    interpretation.subject.charAt(0).toUpperCase() +
    interpretation.subject.slice(1);

  // fetch students having scores for this subject
  const students = await Student.find({
    "exam_scores.subject": subject
  });

  // filter students with low performance
  const result = students.filter(s => {

    const scores =
      s.exam_scores.filter(e => e.subject === subject);

    if (!scores.length) return false;

    const avg =
      scores.reduce((a, b) => a + b.score, 0) / scores.length;

    return avg < 50;

  });

  return {
    students: result.map(s => ({
      name: s.name,
      issue: `${subject} scores below class average`
    }))
  };

}

module.exports = {
  handleQuery
};