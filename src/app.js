// app entry point – sets up server, middleware and routes

require("dotenv").config();

const express = require("express");
const rateLimit = require("express-rate-limit");
const dns = require("node:dns").promises;

const connectDB = require("./config/db");
const aiRoutes = require("./routes/aiRoutes");
const errorHandler = require("./middleware/errorHandler");
const logger = require("./utils/logger");

const app = express();

// using public DNS to avoid SRV lookup issues with MongoDB Atlas
// Added custom DNS servers after facing SRV resolution issues with MongoDB Atlas
dns.setServers(["1.1.1.1", "8.8.8.8"]);

// connect to database
connectDB();

// parse JSON requests
app.use(express.json());

// basic rate limiter to avoid abuse
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 50
});

app.use(limiter);

// root route just shows available endpoints
app.get("/", (req, res) => {

  logger.log("Root endpoint accessed");

  res.json({
    service: "Educase AI Module",
    endpoints: [
      "POST /ai/student-insights",
      "POST /ai/query"
    ]
  });

});

// simple health check endpoint
app.get("/health", (req, res) => {

  logger.log("Health check endpoint accessed");

  res.json({
    status: "ok",
    service: "educase-ai-module"
  });

});

// register AI routes
app.use("/ai", aiRoutes);

// global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logger.log(`Server running on port ${PORT}`);
});