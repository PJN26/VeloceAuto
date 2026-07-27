const dealershipRepository = require('../repositories/DealershipRepository');
const { createDealershipSchema } = require('../validators/dealershipValidators');

class DealershipService {
  async createDealership(dealershipData) {
    const { error, value } = createDealershipSchema.validate(dealershipData, { abortEarly: false });
    if (error) {
      const valError = new Error('Dealership validation failed');
      valError.code = 'VALIDATION_ERROR';
      valError.details = error.details.map((d) => ({
        field: d.path.join('.'),
        issue: d.message,
      }));
      throw valError;
    }

    return await dealershipRepository.create(value);
  }

  async getDealershipById(id) {
    return await dealershipRepository.findById(id);
  }

  async getAllDealerships() {
    return await dealershipRepository.findAll();
  }

  async getDealershipsByCity(city) {
    return await dealershipRepository.findByCity(city);
  }
}

module.exports = new DealershipService();
