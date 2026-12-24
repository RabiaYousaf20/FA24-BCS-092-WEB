// routes/auth.js - register and login
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

// Make a token that is valid for 2 hours
function makeToken(user) {
  return jwt.sign(
    { id: user._id.toString(), email: user.email },//payload secerat options
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  );
}

// POST /api/auth  
router.post("/register", async function (req, res) {
  const { name, email, password } = req.body;

  // 400 = the client sent bad data
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email and password are required." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) {
    return res.status(400).json({ error: "Enter a valid email." });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters." });
  }

  try {
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({ error: "This email is already registered." }); // 409 = conflict
    }

    // hash the password 
    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({ name: name, email: email, passwordHash: hash });

    res.status(201).json({     // 201 = created
      message: "Account created.",
      token: makeToken(user),
      user: { id: user._id.toString(), name: user.name, email: user.email }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." }); //agr database crash ho jye tu yr error
  }
});

// POST /api/auth/login  
router.post("/login", async function (req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase() });

    // same message for "no such user" and "wrong password" (do not leak which one)
    if (!user) {
      return res.status(401).json({ error: "Wrong email or password." });
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: "Wrong email or password." });
    }

    res.status(200).json({
      message: "Logged in.",
      token: makeToken(user),
      user: { id: user._id.toString(), name: user.name, email: user.email }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;