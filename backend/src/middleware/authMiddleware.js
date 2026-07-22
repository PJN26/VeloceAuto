const jwt = require('jsonwebtoken');

/**
 * Middleware to authenticate requests using Bearer JWT tokens.
 */
const authenticateUser = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: {
        code: 'UNAUTHENTICATED',
        message: 'Authentication token is missing or invalid.'
      }
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: {
        code: 'UNAUTHENTICATED',
        message: 'Authentication token is invalid or expired.'
      }
    });
  }
};

/**
 * Middleware to restrict access to specific user roles.
 * @param {...string} roles - The roles authorized to access the route.
 */
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Access denied. You do not have the required permissions.'
        }
      });
    }
    next();
  };
};

module.exports = {
  authenticateUser,
  authorizeRoles
};
