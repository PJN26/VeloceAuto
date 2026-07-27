const Joi = require('joi');

const createDealershipSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    'string.empty': 'Name is required',
    'any.required': 'Name is required',
  }),
  address: Joi.string().trim().required().messages({
    'string.empty': 'Address is required',
    'any.required': 'Address is required',
  }),
  city: Joi.string().trim().required().messages({
    'string.empty': 'City is required',
    'any.required': 'City is required',
  }),
  state: Joi.string().trim().required().messages({
    'string.empty': 'State is required',
    'any.required': 'State is required',
  }),
  country: Joi.string().trim().required().messages({
    'string.empty': 'Country is required',
    'any.required': 'Country is required',
  }),
  phone: Joi.string().trim().required().messages({
    'string.empty': 'Phone is required',
    'any.required': 'Phone is required',
  }),
  email: Joi.string().email().trim().optional().allow('', null).messages({
    'string.email': 'Invalid email format',
  }),
  latitude: Joi.number().min(-90).max(90).required().messages({
    'number.base': 'Latitude must be a number between -90 and 90',
    'number.min': 'Latitude must be a number between -90 and 90',
    'number.max': 'Latitude must be a number between -90 and 90',
    'any.required': 'Latitude is required',
  }),
  longitude: Joi.number().min(-180).max(180).required().messages({
    'number.base': 'Longitude must be a number between -180 and 180',
    'number.min': 'Longitude must be a number between -180 and 180',
    'number.max': 'Longitude must be a number between -180 and 180',
    'any.required': 'Longitude is required',
  }),
}).unknown(true);

module.exports = {
  createDealershipSchema,
};
