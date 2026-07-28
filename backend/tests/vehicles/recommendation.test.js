const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
require('../../src/models/Dealership');

describe('Nearby Recommendations API', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
  let customerToken;
  let adminUser;
  let customerUser;

  let dealershipA;
  let dealershipB;
  let dealershipC;

  let targetVehicleId;
  let inStockVehicleId;
  let sameVehicleB;
  let sameVehicleC;
  let similarVehicleB;
  let similarVehicleC;

  beforeEach(async () => {
    // 1. Insert admin & customer users
    const adminRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'hashedpassword',
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    adminUser = { id: adminRes.insertedId, email: 'admin@example.com', role: 'admin' };

    const customerRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Customer User',
      email: 'customer@example.com',
      password: 'hashedpassword',
      role: 'customer',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    customerUser = { id: customerRes.insertedId, email: 'customer@example.com', role: 'customer' };
    customerToken = jwt.sign(customerUser, JWT_SECRET);

    // 2. Insert dealerships with different locations
    // Dealership A (Detroit - Current/Target site)
    const dARes = await mongoose.connection.db.collection('dealerships').insertOne({
      name: 'Dealership A - Detroit',
      address: '100 Woodward Ave',
      city: 'Detroit',
      state: 'MI',
      country: 'USA',
      phone: '313-555-0101',
      latitude: 42.3314,
      longitude: -83.0458,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    dealershipA = dARes.insertedId;

    // Dealership B (Dearborn - Close, ~11 km)
    const dBRes = await mongoose.connection.db.collection('dealerships').insertOne({
      name: 'Dealership B - Dearborn',
      address: '200 Michigan Ave',
      city: 'Dearborn',
      state: 'MI',
      country: 'USA',
      phone: '313-555-0202',
      latitude: 42.3223,
      longitude: -83.1763,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    dealershipB = dBRes.insertedId;

    // Dealership C (Ann Arbor - Far, ~58 km)
    const dCRes = await mongoose.connection.db.collection('dealerships').insertOne({
      name: 'Dealership C - Ann Arbor',
      address: '300 State St',
      city: 'Ann Arbor',
      state: 'MI',
      country: 'USA',
      phone: '734-555-0303',
      latitude: 42.2808,
      longitude: -83.743,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    dealershipC = dCRes.insertedId;

    // 3. Insert target out-of-stock vehicle (Ford Explorer SUV, $40,000, quantity 0)
    const targetRes = await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Ford',
      model: 'Explorer',
      category: 'SUV',
      year: 2023,
      vin: 'VINEXPLORER000000',
      price: 40000,
      mileage: 100,
      status: 'available',
      quantity: 0,
      createdBy: adminUser.id,
      dealership: dealershipA,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    targetVehicleId = targetRes.insertedId;

    // 4. Insert target in-stock vehicle (Tesla Model 3, quantity > 0)
    const inStockRes = await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Tesla',
      model: 'Model 3',
      category: 'Sedan',
      year: 2023,
      vin: 'VINTESLAM30000000',
      price: 35000,
      mileage: 50,
      status: 'available',
      quantity: 2,
      createdBy: adminUser.id,
      dealership: dealershipA,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    inStockVehicleId = inStockRes.insertedId;

    // 5. Same Vehicles (Ford Explorer SUV, same make & model, quantity > 0)
    // Same Vehicle B at Dealership B (Dearborn - Close, quantity = 3, price = 41000)
    const sameVehicleBRes = await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Ford',
      model: 'Explorer',
      category: 'SUV',
      year: 2023,
      vin: 'VINEXPLORERB00000',
      price: 41000,
      mileage: 80,
      status: 'available',
      quantity: 3,
      createdBy: adminUser.id,
      dealership: dealershipB,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    sameVehicleB = sameVehicleBRes.insertedId;

    // Same Vehicle C at Dealership C (Ann Arbor - Far, quantity = 1, price = 39000)
    const sameVehicleCRes = await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Ford',
      model: 'Explorer',
      category: 'SUV',
      year: 2023,
      vin: 'VINEXPLORERC00000',
      price: 39000,
      mileage: 90,
      status: 'available',
      quantity: 1,
      createdBy: adminUser.id,
      dealership: dealershipC,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    sameVehicleC = sameVehicleCRes.insertedId;

    // Same Vehicle Out of Stock at Dealership B (Should be excluded)
    await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Ford',
      model: 'Explorer',
      category: 'SUV',
      year: 2023,
      vin: 'VINEXPLORERBOUTSTK',
      price: 40000,
      mileage: 100,
      status: 'available',
      quantity: 0,
      createdBy: adminUser.id,
      dealership: dealershipB,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // 6. Similar Vehicles (Same category = SUV, different make & model, quantity > 0)
    // Similar Vehicle B (Jeep Grand Cherokee, category = SUV, Dealership B - Close, price = 42000 [within +20% of 40000], quantity = 2)
    const similarVehicleBRes = await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Jeep',
      model: 'Grand Cherokee',
      category: 'SUV',
      year: 2022,
      vin: 'VINJEEPCHEROKEEB0',
      price: 42000,
      mileage: 5000,
      status: 'available',
      quantity: 2,
      createdBy: adminUser.id,
      dealership: dealershipB,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    similarVehicleB = similarVehicleBRes.insertedId;

    // Similar Vehicle C (Toyota RAV4, category = SUV, Dealership C - Far, price = 34000 [within -20% of 40000], quantity = 5)
    const similarVehicleCRes = await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Toyota',
      model: 'RAV4',
      category: 'SUV',
      year: 2023,
      vin: 'VINTOYOTARAV4C000',
      price: 34000,
      mileage: 10,
      status: 'available',
      quantity: 5,
      createdBy: adminUser.id,
      dealership: dealershipC,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    similarVehicleC = similarVehicleCRes.insertedId;

    // Similar Vehicle at CURRENT Dealership A (Should be excluded)
    await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Chevrolet',
      model: 'Tahoe',
      category: 'SUV',
      year: 2022,
      vin: 'VINCHEVYTAHOEA000',
      price: 43000,
      mileage: 3000,
      status: 'available',
      quantity: 1,
      createdBy: adminUser.id,
      dealership: dealershipA,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Similar Vehicle Price Too High ($50,000 > 1.2 * 40000, should be excluded)
    await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Lexus',
      model: 'RX',
      category: 'SUV',
      year: 2023,
      vin: 'VINLEXUSRXHIGH000',
      price: 50000,
      mileage: 20,
      status: 'available',
      quantity: 2,
      createdBy: adminUser.id,
      dealership: dealershipB,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Similar Vehicle Price Too Low ($30,000 < 0.8 * 40000, should be excluded)
    await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Hyundai',
      model: 'Kona',
      category: 'SUV',
      year: 2022,
      vin: 'VINHYUNDAIKONALOW',
      price: 30000,
      mileage: 12000,
      status: 'available',
      quantity: 4,
      createdBy: adminUser.id,
      dealership: dealershipB,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  });

  describe('GET /api/vehicles/:id/nearby', () => {
    it('should successfully return nearby recommendations even if unauthenticated', async () => {
      const res = await request(app).get(`/api/vehicles/${targetVehicleId}/nearby`);
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.sameCars).toBeDefined();
      expect(res.body.data.similarCars).toBeDefined();
    });

    it('should return 404 Resource Not Found if vehicle is not found', async () => {
      const nonExistentId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .get(`/api/vehicles/${nonExistentId}/nearby`)
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('RESOURCE_NOT_FOUND');
    });

    it('should return 400 if vehicle ID is invalid format', async () => {
      const res = await request(app)
        .get('/api/vehicles/invalid-id-format/nearby')
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return empty recommendations if requested vehicle is in stock (quantity > 0)', async () => {
      const res = await request(app)
        .get(`/api/vehicles/${inStockVehicleId}/nearby`)
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.sameCars).toEqual([]);
      expect(res.body.data.similarCars).toEqual([]);
    });

    it('should calculate and return nearby recommendations sorted by distance when out of stock', async () => {
      const res = await request(app)
        .get(`/api/vehicles/${targetVehicleId}/nearby`)
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);

      const { sameCars, similarCars } = res.body.data;

      // 1. Verify counts
      expect(sameCars.length).toBe(2); // sameVehicleB (Dearborn), sameVehicleC (Ann Arbor)
      expect(similarCars.length).toBe(2); // similarVehicleB (Dearborn), similarVehicleC (Ann Arbor)

      // 2. Verify sorting by distance ascending (closest first)
      // Dearborn (~11km) is closer than Ann Arbor (~58km)
      expect(sameCars[0].vehicle._id.toString()).toBe(sameVehicleB.toString());
      expect(sameCars[1].vehicle._id.toString()).toBe(sameVehicleC.toString());

      expect(similarCars[0].vehicle._id.toString()).toBe(similarVehicleB.toString());
      expect(similarCars[1].vehicle._id.toString()).toBe(similarVehicleC.toString());

      // 3. Verify distances are returned and calculated
      expect(sameCars[0].distance).toBeDefined();
      expect(sameCars[0].distance).toBeLessThan(sameCars[1].distance);
      expect(similarCars[0].distance).toBeLessThan(similarCars[1].distance);

      // 4. Verify populated dealership information is included
      expect(sameCars[0].dealership).toBeDefined();
      expect(sameCars[0].dealership.name).toBe('Dealership B - Dearborn');
      expect(sameCars[0].dealership.latitude).toBe(42.3223);

      // 5. Excludes out of stock recommendations and current dealership
      // Verify no vehicle from Dealership A is recommended
      const allRecs = [...sameCars, ...similarCars];
      allRecs.forEach((rec) => {
        expect(rec.dealership._id.toString()).not.toBe(dealershipA.toString());
        expect(rec.vehicle.quantity).toBeGreaterThan(0);
      });

      // Excludes same cars from similar cars (no duplicates)
      const sameIds = sameCars.map((c) => c.vehicle._id.toString());
      similarCars.forEach((c) => {
        expect(sameIds).not.toContain(c.vehicle._id.toString());
      });
    });

    it('should return empty lists if no alternatives exist at other dealerships', async () => {
      // Create a unique out-of-stock vehicle with a category that no other vehicle shares
      const uniqueRes = await mongoose.connection.db.collection('vehicles').insertOne({
        make: 'Ferrari',
        model: 'Roma',
        category: 'Exotic Coupe',
        year: 2024,
        vin: 'VINFERRARIROMA000',
        price: 250000,
        mileage: 5,
        status: 'available',
        quantity: 0,
        createdBy: adminUser.id,
        dealership: dealershipA,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      const uniqueId = uniqueRes.insertedId;

      const res = await request(app)
        .get(`/api/vehicles/${uniqueId}/nearby`)
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.sameCars).toEqual([]);
      expect(res.body.data.similarCars).toEqual([]);
    });
  });
});
