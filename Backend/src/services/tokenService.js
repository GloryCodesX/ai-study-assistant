const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const RefreshToken = require("../models/refreshToken");

const REFRESH_DAYS = Number(process.env.REFRESH_TOKEN_DAYS) || 7;
const COOKIE_NAME = "refreshToken";

const hashToken = (t) => crypto.createHash("sha256").update(t).digest("hex");

const signAccessToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRES || "15m",
  });

const clearOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production" || process.env.COOKIE_SAMESITE === "none",
  sameSite: process.env.COOKIE_SAMESITE || "lax",
  path: "/api/auth", // the browser only sends this cookie to auth routes
};
const cookieOptions = { ...clearOptions, maxAge: REFRESH_DAYS * 24 * 60 * 60 * 1000 };

const issueRefreshToken = async (res, userId) => {
  const raw = crypto.randomBytes(40).toString("hex");
  await RefreshToken.create({
    user: userId,
    tokenHash: hashToken(raw),
    expiresAt: new Date(Date.now() + REFRESH_DAYS * 24 * 60 * 60 * 1000),
  });
  res.cookie(COOKIE_NAME, raw, cookieOptions);
};

// Atomic delete: a token can only be used once. Returns the user id or null.
const consumeRefreshToken = async (raw) => {
  const doc = await RefreshToken.findOneAndDelete({ tokenHash: hashToken(raw) });
  if (!doc || doc.expiresAt < new Date()) return null;
  return doc.user;
};

const revokeRefreshToken = (raw) => RefreshToken.deleteOne({ tokenHash: hashToken(raw) });
const revokeAllForUser = (userId) => RefreshToken.deleteMany({ user: userId });

module.exports = {
  COOKIE_NAME,
  clearOptions,
  hashToken,
  signAccessToken,
  issueRefreshToken,
  consumeRefreshToken,
  revokeRefreshToken,
  revokeAllForUser,
};