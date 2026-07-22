const { param, body } = require('express-validator');

const purchaseRules = [
  param('id')
    .isMongoId()
    .withMessage('Invalid vehicle ID format'),
];

module.exports = {
  purchaseRules,
};
