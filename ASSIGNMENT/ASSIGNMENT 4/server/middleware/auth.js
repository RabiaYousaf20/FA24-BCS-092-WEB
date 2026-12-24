// Custom middleware #2:
const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const parts = header.split(" ");

  if (parts[0] !== "Bearer" || !parts[1]) {
    return res.status(401).json({ error: "Please log in first." });
  }

  try {
    // throws an error if the token is fake or expired
    const payload = jwt.verify(parts[1], process.env.JWT_SECRET);
    req.user = { id: payload.id, email: payload.email };
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token." });
  }
}

module.exports = requireAuth;