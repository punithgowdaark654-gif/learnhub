const express = require("express");
const router = express.Router();
const Course = require("../models/course");

// Get all courses
router.get("/", async (req,res)=>{
  const courses = await Course.find();
  res.json(courses);
});

// Add course (for admin)
router.post("/add", async (req,res)=>{
  const {title,description,video} = req.body;
  const course = new Course({title,description,video});
  await course.save();
  res.json({message:"Course added successfully"});
});

module.exports = router;