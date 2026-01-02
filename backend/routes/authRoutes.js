const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");



const router = express.Router();


// register
router.post("/register", async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      gender,
      state,
      mobile
    } = req.body;

    
    if (!name || !email || !password || !gender || !state || !mobile) {
      return res.status(400).json({ message: "All fields are required" });
    }

   
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      gender,
      state,
      mobile
    });

    await user.save();

    res.status(201).json({ message: "User Registered Successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// login

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not registered" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login Successful" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
