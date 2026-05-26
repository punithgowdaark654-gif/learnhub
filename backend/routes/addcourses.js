const mongoose = require("mongoose");
const Course = require("./models/course");

mongoose.connect("mongodb://127.0.0.1:27017/online-learning")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const courses = [
  { title: "Web Development", description: "Learn HTML, CSS, JS", video: "videos/web-dev.mp4" },
  { title: "Python Programming", description: "Learn Python basics and projects", video: "videos/python.mp4" }
];

Course.insertMany(courses)
  .then(() => {
    console.log("Courses added successfully");
    mongoose.disconnect();
  })
  .catch(err => console.log(err));