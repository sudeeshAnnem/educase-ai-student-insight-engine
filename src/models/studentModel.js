const mongoose = require("mongoose");

// Attendance records for a student
const attendanceSchema = new mongoose.Schema({
  date: Date,
  status: {
    type: String,
    enum: ["present", "absent"],
    required: true
  }
});

// Homework completion status
const homeworkSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true
  },
  completed: {
    type: Boolean,
    required: true
  }
});

// Exam scores for subjects
const examSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    required: true
  }
});

// Main student schema
const studentSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  // Attendance history
  attendance: [attendanceSchema],

  // Homework records
  homework: [homeworkSchema],

  // Exam performance data
  exam_scores: [examSchema]

}, {
  timestamps: true
});

module.exports = mongoose.model("Student", studentSchema);