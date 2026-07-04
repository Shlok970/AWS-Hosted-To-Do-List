// =============================================
// AUTH ROUTES — Register & Login endpoints
// =============================================

const express = require('express');
const { body } = require('express-validator');
const { register, login } = require('../controllers/authController');

// Create a new Express router
const router = express.Router();

// -------------------------------------------------
// POST /api/auth/register
// -------------------------------------------------
// Validation rules are defined inline as an array of middleware.
// They run BEFORE the register controller function.
router.post(
  '/register',
  [
    // 'name' must not be empty
    body('name', 'Name is required').notEmpty(),

    // 'email' must be a valid email address
    body('email', 'Please include a valid email').isEmail(),

    // 'password' must be at least 6 characters long
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
  ],
  register // Controller function that handles the actual registration logic
);

// -------------------------------------------------
// POST /api/auth/login
// -------------------------------------------------
router.post(
  '/login',
  [
    // 'email' must be a valid email address
    body('email', 'Please include a valid email').isEmail(),

    // 'password' must not be empty
    body('password', 'Password is required').notEmpty(),
  ],
  login // Controller function that handles the actual login logic
);

module.exports = router;
