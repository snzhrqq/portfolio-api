const requiredFields = ["name", "email", "title", "bio"];

function validateProfile(req, res, next) {
  const body = req.body || {};

  const missing = requiredFields.filter(
    (field) => typeof body[field] !== "string" || body[field].trim() === ""
  );

  if (missing.length > 0) {
    return res.status(400).json({
      error: "Missing or empty fields",
      fields: missing
    });
  }

  if (!body.email.includes("@")) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  next();
}

module.exports = validateProfile;