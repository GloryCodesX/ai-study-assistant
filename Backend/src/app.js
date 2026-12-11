require('dotenv').config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { aiLimiter, authLimiter } = require('./middleware/rateLimit');
const errorHandler = require('./middleware/errorHandler');

const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");
const { apiLimiter } = require("./middleware/rateLimiters");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// Needed on hosts that sit behind a proxy (Render, Railway, Heroku...)
if (process.env.NODE_ENV === "production") app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true, // needed for the refresh-token cookie in step 4
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/api", apiLimiter);
app.use("/api", authLimiter,  authRoutes);
app.use("/api/notes", noteRoutes);
app.use('/api/chat', aiLimiter, require('./routes/chat'));
app.use('/api/documents', require('./routes/documents'));
app.use('/api/flashcards', aiLimiter, require('./routes/flashcards'));


app.use(notFound);
app.use(errorHandler);

module.exports = app;