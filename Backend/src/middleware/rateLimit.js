const rateLimit = require('express-rate-limit');
const isTest = process.env.NODE_ENV === "test";
const isProd = process.env.NODE_ENV === "production";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: isProd ? 10 : 100, // strict in production, relaxed while you test in Postman
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many attempts. Please try again later." },
  skip: () => isTest,
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests. Please slow down." },
  skip: () => isTest,
});
// middleware/rateLimit.js


exports.aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,                       // 10 AI requests / minute / IP
  message: { message: 'Too many requests, slow down.' },
});

exports.authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,                       // protects login from brute force
});

module.exports = { authLimiter, apiLimiter };