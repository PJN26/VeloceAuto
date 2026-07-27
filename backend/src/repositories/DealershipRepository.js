const Dealership = require('../models/Dealership');

class DealershipRepository {
  async create(dealershipData) {
    const dealership = new Dealership(dealershipData);
    return await dealership.save();
  }

  async findById(id) {
    return await Dealership.findById(id);
  }

  async findAll() {
    return await Dealership.find({});
  }

  async findByCity(city) {
    return await Dealership.find({ city: { $regex: city, $options: 'i' } });
  }
}

module.exports = new DealershipRepository();
