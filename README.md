# Educase AI Student Insight Engine

This project implements an **AI-powered student insight module** for the
Educase School ERP platform.\
The goal of the module is to analyze student academic data and generate
insights that help teachers identify students who may need attention.

The system combines **rule-based analysis with AI reasoning** to provide
meaningful insights about student performance.

------------------------------------------------------------------------

## Features

### AI Student Insight Generator

API:\
POST `/ai/student-insights`

This endpoint analyzes structured student data including:

-   Attendance trends
-   Homework completion
-   Exam performance

The system processes the data and generates insights such as:

-   Declining exam performance
-   Low attendance patterns
-   Poor homework completion

Example response:

``` json
{
 "risk_level": "medium",
 "insights": [
   "Attendance below acceptable threshold",
   "Math scores declining recently",
   "Homework completion below average"
 ]
}
```

------------------------------------------------------------------------

### Natural Language Query API

API:\
POST `/ai/query`

Teachers can ask questions about student performance in plain English.

Example request:

``` json
{
 "question": "Which students have poor math performance?"
}
```

Example response:

``` json
{
 "students": [
   {
     "name": "Rohan",
     "issue": "Math scores below class average"
   }
 ]
}
```

The system interprets the question and converts it into a structured
data query.

------------------------------------------------------------------------

## Architecture Overview

The project follows a **modular Node.js architecture** to keep
responsibilities separated and the codebase maintainable.

    Client Request
          │
          ▼
       Routes
          │
          ▼
     Controllers
          │
          ▼
     Insight Orchestrator
          │
     ┌────┴─────┐
     ▼          ▼
    Rule Engine   AI Service
          │          │
          └────┬─────┘
               ▼
            AI Guard
               │
               ▼
           API Response

------------------------------------------------------------------------

## AI Approach

The system uses a **hybrid AI architecture**.

### Rule Engine

The rule engine identifies deterministic patterns such as:

-   Attendance below threshold
-   Homework completion below expected levels
-   Declining exam trends

This ensures basic insights are always available.

### AI Service

An LLM is used to generate contextual insights based on summarized
student data.

For this implementation, the project uses:

**Groq LLM (Llama-based model)**

Reasons for using Groq:

-   Fast inference
-   Free developer tier
-   Compatible with OpenAI-style APIs

### AI Guard

Since LLMs can occasionally return malformed responses, an AI guard
layer validates the output structure before returning it to the client.

------------------------------------------------------------------------

## Technology Stack

Backend

-   Node.js
-   Express.js

Database

-   MongoDB
-   Mongoose

AI Integration

-   Groq LLM API

Utilities

-   Joi validation
-   Custom logging utility
-   Centralized error handling

------------------------------------------------------------------------

## Project Structure

    src
    │
    ├── config
    │   ├── db.js
    │   └── llm.js
    │
    ├── controllers
    │   └── aiController.js
    │
    ├── routes
    │   └── aiRoutes.js
    │
    ├── services
    │   ├── aiService.js
    │   ├── insightService.js
    │   ├── queryService.js
    │   └── studentInsightOrchestrator.js
    │
    ├── engines
    │   └── ruleEngine.js
    │
    ├── models
    │   └── studentModel.js
    │
    ├── utils
    │   ├── validation.js
    │   ├── aiGuard.js
    │   ├── logger.js
    │   └── responseFormatter.js
    │
    ├── middleware
    │   └── errorHandler.js
    │
    └── app.js

------------------------------------------------------------------------

## Setup Instructions

Install dependencies

    npm install

Start the application

    npm start

The server will run on:

    http://localhost:3000

------------------------------------------------------------------------

## Environment Variables

Create a `.env` file:

    PORT=3000
    MONGO_URI=your_mongodb_connection
    GROQ_API_KEY=your_groq_api_key

------------------------------------------------------------------------

## Seed Data (Test Dataset)

A seed script is included in the project to populate MongoDB with sample student data.

This dataset helps quickly test the APIs without manually inserting records.

The seed data includes:

attendance records

homework completion data

exam scores for different subjects

Run the seed script:

node seed.js

This will insert sample students into the database.

Example seeded student record:

``` json
{
 "name": "Rohan",
 "attendance": [
   { "date": "2026-03-01", "status": "present" },
   { "date": "2026-03-02", "status": "absent" }
 ],
 "homework": [
   { "subject": "Math", "completed": true },
   { "subject": "Science", "completed": false }
 ],
 "exam_scores": [
   { "subject": "Math", "score": 45 },
   { "subject": "Math", "score": 38 },
   { "subject": "Science", "score": 70 }
 ]
}
```
This data allows the insight engine to detect patterns like declining scores or low attendance.

Environment Variables

------------------------------------------------------------------------

## API Endpoints

Generate insights

    POST /ai/student-insights

Natural language query

    POST /ai/query

Health check

    GET /health

------------------------------------------------------------------------

## Future Improvements

Possible enhancements for the module:

-   Multi-student analysis
-   Class-level performance insights
-   Recommendation engine for teachers
-   Integration with dashboard UI

------------------------------------------------------------------------

## Summary

This project demonstrates how AI can be integrated into backend systems
to analyze academic data and generate meaningful insights.

The implementation focuses on:

-   clean modular architecture
-   hybrid rule + AI analysis
-   safe AI integration
-   maintainable Node.js design
