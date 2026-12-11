const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.issues.map((i) => ({
      field: i.path.join("."),
      message: i.message,
    }));
    return res.status(400).json({ message: "Validation failed", errors });
  }

  // cleaned data: trimmed, lowercased, and unknown fields (e.g. "role") stripped
  req.body = result.data;
  next();
};

module.exports = validate;