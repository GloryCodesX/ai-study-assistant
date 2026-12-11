const express = require ("express");
const protect = require("../middleware/authMiddleware");

const{
    register,
    login,
    getMe,
    
}= require("../controllers/auth_controllers");
const validate = require("../middleware/validate");
const { authLimiter } = require("../middleware/rateLimit");
const { registerSchema, loginSchema } = require("../validators/authValidators");

const router = express.Router();

//Register
router.post("/register", authLimiter, validate(registerSchema), register);
//Login
router.post("/login", authLimiter, validate(loginSchema), login);
// Get logged-in user
router.get("/me", protect, getMe);


module.exports =router;