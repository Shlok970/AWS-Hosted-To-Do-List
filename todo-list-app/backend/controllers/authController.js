// =============================================
// AUTH CONTROLLER — Handles Register & Login
// =============================================

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');

// -------------------------------------------------
// Helper: Generate a JWT token for a given user ID
// -------------------------------------------------
/**
 * generateToken(userId)
 * Creates a signed JSON Web Token.
 *  - Payload contains the user's database _id.
 *  - Token expires in 7 days.
 *  - Signed with JWT_SECRET from environment variables.
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '7d', // Token is valid for 7 days
  });
};

// -------------------------------------------------
// POST /api/auth/register — Create a new user
// -------------------------------------------------
/**
 * register
 * --------
 * Steps:
 *  1. Validate the request body (name, email, password) using express-validator.
 *  2. Check if a user with that email already exists.
 *  3. Hash the password with bcryptjs (10 salt rounds).
 *  4. Save the new user to the database.
 *  5. Generate a JWT token and send it back with user info.
 */
const register = async (req, res) => {
  try {
    // Step 1: Check for validation errors from express-validator
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Destructure the fields from the request body
    const { name, email, password } = req.body;

    // Step 2: Check if a user already exists with this email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Step 3: Hash the password before storing it
    // Salt rounds = 10 — higher is more secure but slower
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Step 4: Create a new user document in the database
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Step 5: Generate a token and respond with user data
    const token = generateToken(user._id);

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Register Error:', error.message);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// -------------------------------------------------
// POST /api/auth/login — Authenticate a user
// -------------------------------------------------
/**
 * login
 * -----
 * Steps:
 *  1. Validate the request body (email, password).
 *  2. Find the user by email.
 *  3. Compare the provided password with the stored hash.
 *  4. If valid, generate a JWT token and send it back.
 */
const login = async (req, res) => {
  try {
    // Step 1: Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Step 2: Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Step 3: Compare provided password with the hashed password in the DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Step 4: Generate token and respond
    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Login Error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
};

// Export both functions so routes can use them
module.exports = { register, login };
