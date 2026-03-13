const Joi = require("joi");

// Validates input for POST /ai/student-insights
// Ensures required academic data is present
const studentInsightSchema = Joi.object({

  student_id: Joi.string().required(),

  attendance: Joi.array().required(),

  homework: Joi.array().required(),

  exam_scores: Joi.array().required()

});

module.exports = {
  studentInsightSchema
};