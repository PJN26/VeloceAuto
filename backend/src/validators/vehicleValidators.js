const Joi = require('joi');

const createVehicleSchema = Joi.object({
  make: Joi.string().trim().required().messages({
    'string.empty': 'Make is required',
    'any.required': 'Make is required',
  }),
  model: Joi.string().trim().required().messages({
    'string.empty': 'Model is required',
    'any.required': 'Model is required',
  }),
  category: Joi.string().trim().min(1).optional().messages({
    'string.empty': 'Category cannot be empty',
  }),
  year: Joi.number().integer().min(1886).max(2100).required().messages({
    'number.base': 'Year must be an integer between 1886 and 2100',
    'number.integer': 'Year must be an integer between 1886 and 2100',
    'number.min': 'Year must be an integer between 1886 and 2100',
    'number.max': 'Year must be an integer between 1886 and 2100',
    'any.required': 'Year must be an integer between 1886 and 2100',
  }),
  vin: Joi.string().trim().required().messages({
    'string.empty': 'VIN is required',
    'any.required': 'VIN is required',
  }),
  price: Joi.number().positive().required().messages({
    'number.base': 'Price must be a positive number',
    'number.positive': 'Price must be a positive number',
    'any.required': 'Price must be a positive number',
  }),
  mileage: Joi.number().integer().min(0).optional().messages({
    'number.base': 'Mileage cannot be negative',
    'number.integer': 'Mileage cannot be negative',
    'number.min': 'Mileage cannot be negative',
  }),
  status: Joi.string().valid('available', 'reserved', 'sold').optional().messages({
    'any.only': 'Status must be available, reserved, or sold',
  }),
  images: Joi.array().items(Joi.string()).optional().messages({
    'array.base': 'Images must be an array of strings',
  }),
  image: Joi.string().allow('', null).optional().messages({
    'string.base': 'Image must be a string',
  }),
  color: Joi.string().trim().required().messages({
    'string.empty': 'Color is required',
    'any.required': 'Color is required',
  }),
  transmission: Joi.string().trim().required().messages({
    'string.empty': 'Transmission is required',
    'any.required': 'Transmission is required',
  }),
  fuelType: Joi.string().trim().required().messages({
    'string.empty': 'Fuel Type is required',
    'any.required': 'Fuel Type is required',
  }),
  bodyType: Joi.string().trim().required().messages({
    'string.empty': 'Body Type is required',
    'any.required': 'Body Type is required',
  }),
  dealership: Joi.string().regex(/^[0-9a-fA-F]{24}$/).optional().messages({
    'string.pattern.base': 'Invalid dealership ID format',
  }),
}).unknown(true);

const updateVehicleSchema = Joi.object({
  make: Joi.string().trim().min(1).optional().messages({
    'string.empty': 'Make cannot be empty',
  }),
  model: Joi.string().trim().min(1).optional().messages({
    'string.empty': 'Model cannot be empty',
  }),
  category: Joi.string().trim().min(1).optional().messages({
    'string.empty': 'Category cannot be empty',
  }),
  year: Joi.number().integer().min(1886).max(2100).optional().messages({
    'number.base': 'Year must be an integer between 1886 and 2100',
    'number.integer': 'Year must be an integer between 1886 and 2100',
    'number.min': 'Year must be an integer between 1886 and 2100',
    'number.max': 'Year must be an integer between 1886 and 2100',
  }),
  vin: Joi.string().trim().min(1).optional().messages({
    'string.empty': 'VIN cannot be empty',
  }),
  price: Joi.number().positive().optional().messages({
    'number.base': 'Price must be a positive number',
    'number.positive': 'Price must be a positive number',
  }),
  mileage: Joi.number().integer().min(0).optional().messages({
    'number.base': 'Mileage cannot be negative',
    'number.integer': 'Mileage cannot be negative',
    'number.min': 'Mileage cannot be negative',
  }),
  status: Joi.string().valid('available', 'reserved', 'sold').optional().messages({
    'any.only': 'Status must be available, reserved, or sold',
  }),
  images: Joi.array().items(Joi.string()).optional().messages({
    'array.base': 'Images must be an array of strings',
  }),
  image: Joi.string().allow('', null).optional().messages({
    'string.base': 'Image must be a string',
  }),
  color: Joi.string().trim().min(1).optional().messages({
    'string.empty': 'Color cannot be empty',
  }),
  transmission: Joi.string().trim().min(1).optional().messages({
    'string.empty': 'Transmission cannot be empty',
  }),
  fuelType: Joi.string().trim().min(1).optional().messages({
    'string.empty': 'Fuel Type cannot be empty',
  }),
  bodyType: Joi.string().trim().min(1).optional().messages({
    'string.empty': 'Body Type cannot be empty',
  }),
  dealership: Joi.string().regex(/^[0-9a-fA-F]{24}$/).optional().messages({
    'string.pattern.base': 'Invalid dealership ID format',
  }),
}).unknown(true);

const searchVehicleSchema = Joi.object({
  minPrice: Joi.number().min(0).optional().messages({
    'number.base': 'minPrice must be greater than or equal to 0',
    'number.min': 'minPrice must be greater than or equal to 0',
  }),
  maxPrice: Joi.number().min(0).optional().messages({
    'number.base': 'maxPrice must be greater than or equal to 0',
    'number.min': 'maxPrice must be greater than or equal to 0',
  }),
})
  .custom((value, helpers) => {
    const minPrice = parseFloat(value.minPrice);
    const maxPrice = parseFloat(value.maxPrice);
    if (!isNaN(minPrice) && !isNaN(maxPrice) && maxPrice < minPrice) {
      return helpers.message('maxPrice must be greater than or equal to minPrice');
    }
    return value;
  })
  .unknown(true);

module.exports = {
  createVehicleSchema,
  updateVehicleSchema,
  searchVehicleSchema,
};
