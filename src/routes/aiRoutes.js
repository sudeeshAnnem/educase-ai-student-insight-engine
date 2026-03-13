// Routes for AI related APIs

const express = require("express");
const router = express.Router();

const controller = require("../controllers/aiController");
const logger = require("../utils/logger");

// generate insights from student academic data
router.post("/student-insights", (req, res, next) => {

  logger.log("POST /ai/student-insights");

  controller.generateInsights(req, res, next);

});

// handle natural language teacher queries
router.post("/query", (req, res, next) => {

  logger.log("POST /ai/query");

  controller.queryStudents(req, res, next);

});

module.exports = router;