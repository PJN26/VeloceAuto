const { param, body } = require('express-validator');

const purchaseRules = [
  param('id')
    .isMongoId()
    .withMessage('Invalid vehicle ID format'),
];

const restockRules = [
  param('id')
    .isMongoId()
    .withMessage('Invalid vehicle ID format'),
  body('quantity')
    .exists()
    .withMessage('Quantity is required')
    .bail()
    .isInt({ gt: 0 })
    .withMessage('Quantity must be an integer greater than 0'),
];

module.exports = {
  purchaseRules,
  restockRules,
};
