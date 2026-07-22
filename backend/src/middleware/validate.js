/**
 * Middleware factory that validates Joi schemas against request params, body, and query.
 * Rejects requests early with validation standard formatting if errors exist.
 *
 * @param {Object} schemas - Configuration containing params, body, and/or query Joi schemas.
 */
const validate = (schemas) => {
  return (req, res, next) => {
    const details = [];

    if (schemas.params) {
      const { error, value } = schemas.params.validate(req.params, { abortEarly: false });
      if (error) {
        details.push(
          ...error.details.map((d) => ({
            field: d.path.join('.'),
            issue: d.message,
          }))
        );
      } else {
        req.params = value;
      }
    }

    if (schemas.body) {
      const { error, value } = schemas.body.validate(req.body, { abortEarly: false });
      if (error) {
        details.push(
          ...error.details.map((d) => ({
            field: d.path.join('.'),
            issue: d.message,
          }))
        );
      } else {
        req.body = value;
      }
    }

    if (schemas.query) {
      const { error, value } = schemas.query.validate(req.query, { abortEarly: false });
      if (error) {
        details.push(
          ...error.details.map((d) => ({
            field: d.path.join('.'),
            issue: d.message,
          }))
        );
      } else {
        req.query = value;
      }
    }

    if (details.length > 0) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'One or more input fields failed validation rules.',
          details,
        },
      });
    }

    next();
  };
};

module.exports = validate;
