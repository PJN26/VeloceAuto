const { body, query } = require('express-validator');

const createVehicleRules = [
  body('make').trim().notEmpty().withMessage('Make is required'),
  body('model').trim().notEmpty().withMessage('Model is required'),
  body('category').optional().trim().notEmpty().withMessage('Category cannot be empty'),
  body('year')
    .isInt({ min: 1886, max: 2100 })
    .withMessage('Year must be an integer between 1886 and 2100'),
  body('vin').trim().notEmpty().withMessage('VIN is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  body('mileage').optional().isInt({ min: 0 }).withMessage('Mileage cannot be negative'),
  body('status')
    .optional()
    .isIn(['available', 'reserved', 'sold'])
    .withMessage('Status must be available, reserved, or sold'),
  body('images').optional().isArray().withMessage('Images must be an array of strings'),
];

const updateVehicleRules = [
  body('make').optional().trim().notEmpty().withMessage('Make cannot be empty'),
  body('model').optional().trim().notEmpty().withMessage('Model cannot be empty'),
  body('category').optional().trim().notEmpty().withMessage('Category cannot be empty'),
  body('year')
    .optional()
    .isInt({ min: 1886, max: 2100 })
    .withMessage('Year must be an integer between 1886 and 2100'),
  body('vin').optional().trim().notEmpty().withMessage('VIN cannot be empty'),
  body('price').optional().isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  body('mileage').optional().isInt({ min: 0 }).withMessage('Mileage cannot be negative'),
  body('status')
    .optional()
    .isIn(['available', 'reserved', 'sold'])
    .withMessage('Status must be available, reserved, or sold'),
  body('images').optional().isArray().withMessage('Images must be an array of strings'),
];

const searchVehicleRules = [
  query('minPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('minPrice must be greater than or equal to 0'),
  query('maxPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('maxPrice must be greater than or equal to 0'),
  query('maxPrice')
    .optional()
    .custom((value, { req }) => {
      const minPriceVal = parseFloat(req.query.minPrice);
      const maxPriceVal = parseFloat(value);
      if (
        req.query.minPrice !== undefined &&
        !isNaN(minPriceVal) &&
        !isNaN(maxPriceVal) &&
        maxPriceVal < minPriceVal
      ) {
        throw new Error('maxPrice must be greater than or equal to minPrice');
      }
      return true;
    }),
];

module.exports = {
  createVehicleRules,
  updateVehicleRules,
  searchVehicleRules,
};
