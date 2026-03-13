const orchestrator = require("../services/studentInsightOrchestrator");
const queryService = require("../services/queryService");
const { studentInsightSchema } = require("../utils/validation");

// handles POST /ai/student-insights
// validates request and forwards to insight engine
exports.generateInsights = async (req, res, next) => {

  const { error } = studentInsightSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      error: error.details[0].message
    });
  }

  try {

    const result =
      await orchestrator.generateStudentInsights(req.body);

    res.json(result);

  } catch (err) {

    next(err);

  }

};


// handles POST /ai/query
// allows teachers to ask questions about student performance
exports.queryStudents = async (req, res, next) => {

  try {

    const { question } = req.body;

    const result = await queryService.handleQuery(question);

    res.json(result);

  } catch (err) {

    next(err);

  }

};