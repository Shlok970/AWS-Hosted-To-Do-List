// =============================================
// AUTH MIDDLEWARE — Protects routes that need login
// =============================================

const jwt = require('jsonwebtoken');

/**
 * authMiddleware
 * --------------
 * This middleware runs BEFORE protected route handlers.
 * It checks the incoming request for a valid JWT token.
 *
 * How it works:
 *  1. Look for the "Authorization" header (format: "Bearer <token>").
 *  2. Extract the token part after "Bearer ".
 *  3. Verify the token using our JWT_SECRET.
 *  4. If valid, attach the decoded user data (id) to req.user
 *     so the route handler knows which user is making the request.
 *  5. If no token or invalid token, return a 401 Unauthorized response.
 */
const authMiddleware = (req, res, next) => {
  // Step 1: Get the Authorization header
  const authHeader = req.header('Authorization');

  // Step 2: Check if the header exists and starts with "Bearer "
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided, authorization denied' });
  }

  // Step 3: Extract the token (everything after "Bearer ")
  const token = authHeader.split(' ')[1];

  try {
    // Step 4: Verify the token — jwt.verify will throw an error if invalid
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Step 5: Attach the user info from the token payload to the request object
    // This makes req.user.id available in all protected route handlers
    req.user = decoded;

    // Move on to the next middleware or route handler
    next();
  } catch (error) {
    // Token is expired or tampered with
    return res.status(401).json({ message: 'Token is not valid or has expired' });
  }
};

module.exports = authMiddleware;
