const logger = require("../utils/logger");

// Preprocess raw student data before sending it to the rule engine / AI
function preprocessStudentData(data) {

  logger.log("Preprocessing student data");

  // Calculate attendance percentage
  const attendanceRate =
    data.attendance.filter(a => a.status === "present").length /
    data.attendance.length * 100;

  // Calculate homework completion rate
  const homeworkRate =
    data.homework.filter(h => h.completed).length /
    data.homework.length * 100;

  // Determine exam trend (based on last two exams)
  let examTrend = "stable";

  if (data.exam_scores.length >= 2) {

    const last =
      data.exam_scores[data.exam_scores.length - 1].score;

    const prev =
      data.exam_scores[data.exam_scores.length - 2].score;

    if (last < prev) examTrend = "declining";
    if (last > prev) examTrend = "improving";

  }

  logger.log("Student data preprocessing completed");

  return {
    attendance: attendanceRate,
    homework: homeworkRate,
    examTrend
  };

}

module.exports = {
  preprocessStudentData
};