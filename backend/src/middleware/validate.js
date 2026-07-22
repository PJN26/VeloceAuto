const { validationResult } = require('express-validator');

/**
 * Middleware that checks for express-validator errors and rejects
 * requests early with validation standard formatting if errors exist.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'One or more input fields failed validation rules.',
        details: errors.array().map((err) => ({
          field: err.path || err.param,
          issue: err.msg,
        })),
      },
    });
  }
  next();
};

module.exports = validate;
