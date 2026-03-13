require("dotenv").config();

const dns = require('node:dns').promises;
const mongoose = require("mongoose");
const Student = require("./src/models/studentModel");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 5000
});

const students = [

{
  name: "Rohan",

  attendance: [
    { date: new Date("2026-03-01"), status: "present" },
    { date: new Date("2026-03-02"), status: "absent" },
    { date: new Date("2026-03-03"), status: "absent" }
  ],

  homework: [
    { subject: "Math", completed: false },
    { subject: "Science", completed: true },
    { subject: "English", completed: false }
  ],

  exam_scores: [
    { subject: "Math", score: 45 },
    { subject: "Math", score: 38 },
    { subject: "Science", score: 60 }
  ]
},

{
  name: "Aman",

  attendance: [
    { date: new Date("2026-03-01"), status: "present" },
    { date: new Date("2026-03-02"), status: "present" },
    { date: new Date("2026-03-03"), status: "present" }
  ],

  homework: [
    { subject: "Math", completed: true },
    { subject: "Science", completed: true },
    { subject: "English", completed: true }
  ],

  exam_scores: [
    { subject: "Math", score: 85 },
    { subject: "Math", score: 88 },
    { subject: "Science", score: 90 }
  ]
},

{
  name: "Priya",

  attendance: [
    { date: new Date("2026-03-01"), status: "present" },
    { date: new Date("2026-03-02"), status: "present" },
    { date: new Date("2026-03-03"), status: "absent" }
  ],

  homework: [
    { subject: "Math", completed: true },
    { subject: "Science", completed: false },
    { subject: "English", completed: true }
  ],

  exam_scores: [
    { subject: "Math", score: 55 },
    { subject: "Math", score: 50 },
    { subject: "Science", score: 58 }
  ]
},

{
  name: "Arjun",

  attendance: [
    { date: new Date("2026-03-01"), status: "absent" },
    { date: new Date("2026-03-02"), status: "absent" },
    { date: new Date("2026-03-03"), status: "present" }
  ],

  homework: [
    { subject: "Math", completed: false },
    { subject: "Science", completed: false },
    { subject: "English", completed: false }
  ],

  exam_scores: [
    { subject: "Math", score: 35 },
    { subject: "Math", score: 30 },
    { subject: "Science", score: 40 }
  ]
}

];

async function seedDB() {

  try {

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected for seeding");

    await Student.deleteMany();

    await Student.insertMany(students);

    console.log("Seed data inserted successfully");

    process.exit();

  } catch (err) {

    console.error(err);

    process.exit(1);

  }

}

seedDB();