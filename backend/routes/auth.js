const express = require("express");
const router = express.Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
router.post("/register", async (req,res)=>{
  const {name,email,password} = req.body;
  const hashedPassword = await bcrypt.hash(password,10);
  const user = new User({name,email,password:hashedPassword});
  await user.save();
  res.json({message:"User registered successfully"});
});

// Login
router.post("/login", async (req,res)=>{
  const {email,password} = req.body;
  const user = await User.findOne({email});
  if(!user) return res.status(400).json({message:"User not found"});
  const valid = await bcrypt.compare(password,user.password);
  if(!valid) return res.status(400).json({message:"Invalid password"});
  const token = jwt.sign({id:user._id}, "secretKey"); // replace secretKey with a secure key
  res.json({token});
});

module.exports = router;