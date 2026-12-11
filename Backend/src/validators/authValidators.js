const { z } = require("zod");

// bcrypt only uses the first 72 bytes, so cap the length
const password = z
  .string()
  .min(5, "Password must be at least 8 characters")
  .max(72, "Password is too long")
  .regex(/[A-Za-z]/, "Password must contain a letter")
  .regex(/[0-9]/, "Password must contain a number");

const email = z.string().trim().toLowerCase().email("Invalid email address");

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(50),
  email,
  password,
});

const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required"),
});

const forgotPasswordSchema = z.object({ email });
const resetPasswordSchema = z.object({ token: z.string().min(1), password });

module.exports = {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
};