const AppError = require("../utils/AppError");

const notFound = (req, res, next) =>
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));

const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || 500;
  let message = err.message;

  if (err.name === "CastError") {
    status = 400;
    message = "Invalid id";
  } else if (err.code === 11000) {
    status = 409;
    message = "That value already exists";
  } else if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(", ");
  } else if (err.type === "entity.parse.failed") {
    status = 400;
    message = "Invalid JSON body";
  }

  if (status >= 500) {
    console.error(err); // full details stay in your server logs
    message = "Something went wrong"; // never leak internals to the client
  }

  res.status(status).json({ message });
};
// middleware/errorHandler.js
const Anthropic = require('@anthropic-ai/sdk');

module.exports = (err, req, res, next) => {
  console.error(err);

  if (err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ message: 'File too large (max 10 MB)' });
  if (err.message === 'UNSUPPORTED_TYPE') return res.status(415).json({ message: 'Only PDF, DOCX and TXT files are allowed' });

  if (err instanceof Anthropic.APIError) {
    const status = err.status === 429 ? 429 : 502;
    return res.status(status).json({ message: 'The AI service is busy or unavailable. Please try again.' });
  }

  res.status(500).json({ message: 'Internal server error' });
};

module.exports = { notFound, errorHandler };