const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

// Set a longer timeout globally to allow mongodb-memory-server to boot/download on first run
jest.setTimeout(60000);

let mongoServer;

/**
 * Connect to the in-memory MongoDB instance before all tests run.
 */
beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);
});

/**
 * Clear all database collections before each individual test case.
 */
beforeEach(async () => {
  await clearAllCollections();
});

/**
 * Disconnect Mongoose and stop the MongoMemoryServer daemon after all tests complete.
 */
afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

/**
 * Helper utility to iterate through all active collections and wipe data.
 */
async function clearAllCollections() {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    const collection = collections[key];
    await collection.deleteMany({});
  }
}
