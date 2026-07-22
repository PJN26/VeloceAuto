const Joi = require('joi');

const idParamSchema = Joi.object({
  id: Joi.string()
    .regex(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      'string.pattern.base': 'Invalid vehicle ID format',
      'string.empty': 'Invalid vehicle ID format',
      'any.required': 'Invalid vehicle ID format',
    }),
});

const restockSchema = Joi.object({
  quantity: Joi.number().integer().greater(0).required().messages({
    'any.required': 'Quantity is required',
    'number.base': 'Quantity must be an integer greater than 0',
    'number.integer': 'Quantity must be an integer greater than 0',
    'number.greater': 'Quantity must be an integer greater than 0',
  }),
});

module.exports = {
  idParamSchema,
  restockSchema,
};
