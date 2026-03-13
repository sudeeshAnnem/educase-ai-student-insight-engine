const logger = require("../utils/logger");

// Global error handler middleware
// Catches errors from controllers/services and formats response

function errorHandler(err, req, res, next) {

  logger.error(err.message);

  res.status(err.status || 500).json({
    status: "error",
    message: err.message || "Internal server error"
  });

}

module.exports = errorHandler;