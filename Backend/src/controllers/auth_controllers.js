const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const router = express.Router();
const AppError = require("../utils/AppError");

// Compared against when the email doesn't exist, so response time doesn't reveal it
const DUMMY_HASH = bcrypt.hashSync("dummy-password", 10);

const toPublicUser = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
  createdAt: u.createdAt,
});



/* -----------------------------------------
   REGISTER USER
------------------------------------------*/
const register=async (req, res) => {
  try {
    const { name, email, password } = req.body;


    // Validate, checks if all fields are provided
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user already exists
    const cleanEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: cleanEmail });
    if (existing) {
      return res.status(409).json({ message: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const user = await User.create({
      name,
      email:cleanEmail,
      password: hashedPassword
    });

    res.status(201).json({
      message: "Registration successful",
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email },
      //token
    });
  } catch (error) { 
    res.status(500).json({ message: error.message });
  }
};

/* -----------------------------------------
   LOGIN USER
------------------------------------------*/
const login = async (req, res) => {
  console.log("🔥 LOGIN CONTROLLER WAS CALLED 🔥");
  try {
    const { email, password } = req.body;
     console.log("========== LOGIN ==========");
    console.log("Email received:", JSON.stringify(email));
    console.log("Password received:", JSON.stringify(password));

    // Check that fields were provided 
    if (!email || !password) 
     return res.status(400).json({ message: "All fields are required", });
    
    const cleanEmail = email.trim().toLowerCase();

    console.log("Email received:", JSON.stringify(email));
    console.log("Clean email:", JSON.stringify(cleanEmail));


    // Check email
    const user = await User.findOne({ email: cleanEmail });
    console.log("User found:", user ? "YES" : "NO");
    if (user) {
   console.log("Database email:", JSON.stringify(user.email));
   console.log("Database user ID:", user._id);
}

    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    console.log("User email in DB:", user.email);
    console.log("Stored password hash:", user.password);

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
     console.log("Password matches:", isMatch);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    // Generate token
    const token = jwt.sign(
        {  id: user._id }, 
        process.env.JWT_SECRET,
         { expiresIn: "7d"}
);

    res.json({
      message: "Login successful",
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email },
      //token
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: error.message });
  }
  

};

const getMe = async (req, res) => {
  try {

    const user = await User.findById(req.user.id).select("-password");
  
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("Get user error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports ={
    register,
    login,
    getMe,
}; 