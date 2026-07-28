const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const Dealership = require('../../src/models/Dealership');
const Vehicle = require('../../src/models/Vehicle');
const dealershipRepository = require('../../src/repositories/DealershipRepository');
const dealershipService = require('../../src/services/DealershipService');

describe('Dealership Foundation', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
  let adminToken;
  let adminUser;

  beforeEach(async () => {
    // Insert a mock dealership
    const dealRes = await mongoose.connection.db.collection('dealerships').insertOne({
      name: 'Base Dealership',
      address: '100 Base Blvd',
      city: 'Detroit',
      state: 'MI',
      country: 'USA',
      phone: '313-555-9000',
      latitude: 42.0,
      longitude: -83.0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Insert an admin user for API request authentication
    const adminRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'hashedpassword',
      role: 'admin',
      dealershipId: dealRes.insertedId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    adminUser = { id: adminRes.insertedId, email: 'admin@example.com', role: 'admin' };
    adminToken = jwt.sign(adminUser, JWT_SECRET);
  });

  describe('Dealership Model', () => {
    it('should successfully create a dealership with all valid fields', async () => {
      const validData = {
        name: 'Veloce Main Showroom',
        address: '123 Speed Way',
        city: 'Detroit',
        state: 'MI',
        country: 'USA',
        phone: '123-456-7890',
        email: 'detroit@veloce.com',
        latitude: 42.3314,
        longitude: -83.0458,
      };

      const dealership = new Dealership(validData);
      const savedDealership = await dealership.save();

      expect(savedDealership._id).toBeDefined();
      expect(savedDealership.name).toBe(validData.name);
      expect(savedDealership.latitude).toBe(validData.latitude);
      expect(savedDealership.longitude).toBe(validData.longitude);
      expect(savedDealership.createdAt).toBeDefined();
    });

    it('should fail validation if a required field is missing', async () => {
      const invalidData = {
        address: '123 Speed Way',
        city: 'Detroit',
        state: 'MI',
        country: 'USA',
        phone: '123-456-7890',
        latitude: 42.3314,
        longitude: -83.0458,
      };

      const dealership = new Dealership(invalidData);
      let error;
      try {
        await dealership.save();
      } catch (e) {
        error = e;
      }

      expect(error).toBeDefined();
      expect(error.errors.name).toBeDefined();
    });

    it('should fail validation if latitude is out of bounds', async () => {
      const invalidData = {
        name: 'Invalid Lat Showroom',
        address: '123 Speed Way',
        city: 'Detroit',
        state: 'MI',
        country: 'USA',
        phone: '123-456-7890',
        latitude: 95.0, // Max is 90
        longitude: -83.0458,
      };

      const dealership = new Dealership(invalidData);
      let error;
      try {
        await dealership.save();
      } catch (e) {
        error = e;
      }

      expect(error).toBeDefined();
      expect(error.errors.latitude).toBeDefined();
    });

    it('should fail validation if longitude is out of bounds', async () => {
      const invalidData = {
        name: 'Invalid Lng Showroom',
        address: '123 Speed Way',
        city: 'Detroit',
        state: 'MI',
        country: 'USA',
        phone: '123-456-7890',
        latitude: 42.3314,
        longitude: -185.0, // Min is -180
      };

      const dealership = new Dealership(invalidData);
      let error;
      try {
        await dealership.save();
      } catch (e) {
        error = e;
      }

      expect(error).toBeDefined();
      expect(error.errors.longitude).toBeDefined();
    });
  });

  describe('Dealership Repository', () => {
    it('should create and retrieve a dealership', async () => {
      const data = {
        name: 'Repo Showroom',
        address: '456 Fast Lane',
        city: 'Austin',
        state: 'TX',
        country: 'USA',
        phone: '512-555-0199',
        latitude: 30.2672,
        longitude: -97.7431,
      };

      const created = await dealershipRepository.create(data);
      expect(created._id).toBeDefined();

      const found = await dealershipRepository.findById(created._id);
      expect(found).toBeDefined();
      expect(found.name).toBe(data.name);
    });

    it('should retrieve all dealerships', async () => {
      const d1 = {
        name: 'Showroom A',
        address: 'A St',
        city: 'Austin',
        state: 'TX',
        country: 'USA',
        phone: '512-555-0001',
        latitude: 30.2,
        longitude: -97.7,
      };
      const d2 = {
        name: 'Showroom B',
        address: 'B St',
        city: 'Dallas',
        state: 'TX',
        country: 'USA',
        phone: '214-555-0002',
        latitude: 32.7,
        longitude: -96.8,
      };

      await dealershipRepository.create(d1);
      await dealershipRepository.create(d2);

      const all = await dealershipRepository.findAll();
      expect(all.length).toBeGreaterThanOrEqual(2);
    });

    it('should retrieve dealerships by city', async () => {
      const d1 = {
        name: 'Austin Showroom',
        address: 'A St',
        city: 'Austin',
        state: 'TX',
        country: 'USA',
        phone: '512-555-0001',
        latitude: 30.2,
        longitude: -97.7,
      };
      const d2 = {
        name: 'Dallas Showroom',
        address: 'B St',
        city: 'Dallas',
        state: 'TX',
        country: 'USA',
        phone: '214-555-0002',
        latitude: 32.7,
        longitude: -96.8,
      };

      await dealershipRepository.create(d1);
      await dealershipRepository.create(d2);

      const austinList = await dealershipRepository.findByCity('Austin');
      expect(austinList.length).toBe(1);
      expect(austinList[0].city).toBe('Austin');
    });
  });

  describe('Dealership Service', () => {
    it('should validate and create a dealership', async () => {
      const validData = {
        name: 'Service Showroom',
        address: '789 Power Rd',
        city: 'Miami',
        state: 'FL',
        country: 'USA',
        phone: '305-555-0122',
        latitude: 25.7617,
        longitude: -80.1918,
      };

      const result = await dealershipService.createDealership(validData);
      expect(result._id).toBeDefined();
      expect(result.name).toBe(validData.name);
    });

    it('should throw validation error for invalid data', async () => {
      const invalidData = {
        name: '', // Empty name
        address: '789 Power Rd',
        city: 'Miami',
        state: 'FL',
        country: 'USA',
        phone: '305-555-0122',
        latitude: 25.7617,
        longitude: -80.1918,
      };

      let error;
      try {
        await dealershipService.createDealership(invalidData);
      } catch (e) {
        error = e;
      }

      expect(error).toBeDefined();
      expect(error.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('Vehicle & Dealership Relationship', () => {
    it('should allow a vehicle to reference a dealership and populate it', async () => {
      const dealershipData = {
        name: 'Relationship Showroom',
        address: '101 Relation Dr',
        city: 'Chicago',
        state: 'IL',
        country: 'USA',
        phone: '312-555-0144',
        latitude: 41.8781,
        longitude: -87.6298,
      };
      const dealership = new Dealership(dealershipData);
      const savedDealership = await dealership.save();

      const vehicleData = {
        make: 'Ford',
        model: 'Explorer',
        category: 'SUV',
        year: 2023,
        vin: 'VINRELATIONSHIP1',
        price: 45000,
        mileage: 10,
        status: 'available',
        quantity: 2,
        createdBy: adminUser.id,
        dealership: savedDealership._id,
      };

      const vehicle = new Vehicle(vehicleData);
      const savedVehicle = await vehicle.save();

      expect(savedVehicle.dealership.toString()).toBe(savedDealership._id.toString());

      const populatedVehicle = await Vehicle.findById(savedVehicle._id).populate('dealership');
      expect(populatedVehicle.dealership).toBeDefined();
      expect(populatedVehicle.dealership.name).toBe(dealershipData.name);
    });

    it('should allow a vehicle to be created without a dealership (backward compatibility)', async () => {
      const vehicleData = {
        make: 'Ford',
        model: 'F-150',
        category: 'Truck',
        year: 2023,
        vin: 'VINBACKWARDCOMP1',
        price: 52000,
        mileage: 20,
        status: 'available',
        quantity: 1,
        createdBy: adminUser.id,
      };

      const vehicle = new Vehicle(vehicleData);
      const savedVehicle = await vehicle.save();

      expect(savedVehicle._id).toBeDefined();
      expect(savedVehicle.dealership).toBeUndefined();
    });

    it('should successfully create a vehicle with a valid dealership via API', async () => {
      const dealershipData = {
        name: 'API Showroom',
        address: '500 API Blvd',
        city: 'Phoenix',
        state: 'AZ',
        country: 'USA',
        phone: '602-555-0188',
        latitude: 33.4484,
        longitude: -112.074,
      };
      const dealership = new Dealership(dealershipData);
      const savedDealership = await dealership.save();

      // Temporarily assign savedDealership._id to admin's dealershipId
      await mongoose.connection.db.collection('users').updateOne(
        { _id: adminUser.id },
        { $set: { dealershipId: savedDealership._id } }
      );

      const newVehiclePayload = {
        make: 'Toyota',
        model: 'RAV4',
        category: 'SUV',
        year: 2024,
        vin: 'VINTDDRAPI123456',
        price: 32000,
        mileage: 5,
        color: 'Silver',
        transmission: 'Automatic',
        fuelType: 'Hybrid',
        bodyType: 'SUV',
        status: 'available',
        quantity: 4,
        dealership: savedDealership._id.toString(),
      };

      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(newVehiclePayload);

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicle.dealership).toBe(savedDealership._id.toString());
    });

    it('should fail to create a vehicle if dealership ID is invalid via API', async () => {
      const newVehiclePayload = {
        make: 'Toyota',
        model: 'RAV4',
        category: 'SUV',
        year: 2024,
        vin: 'VINTDDRAPI123456F',
        price: 32000,
        mileage: 5,
        color: 'Silver',
        transmission: 'Automatic',
        fuelType: 'Hybrid',
        bodyType: 'SUV',
        status: 'available',
        quantity: 4,
        dealership: 'invalid-dealership-id',
      };

      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(newVehiclePayload);

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });
  });
});
