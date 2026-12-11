const User = require("../models/user");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

// Use after `protect`. Reads the role from the DB so demotions take effect immediately.
const authorize = (...roles) =>
  asyncHandler(async (req, res, next) => {
    const user = await User.findById(req.user.id).select("role");
    if (!user || !roles.includes(user.role)) {
      throw new AppError("Forbidden", 403);
    }
    next();
  });

module.exports = authorize;