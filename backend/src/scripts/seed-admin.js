const bcrypt = require('bcrypt');
const User = require('../models/User');
const connectDB = require('../config/db');
require('dotenv').config();

/**
 * Seeder script to establish a default admin user in the database.
 */
const seedAdmin = async () => {
  await connectDB();
  try {
    const adminEmail = 'admin@example.com';
    const customerEmail = 'customer@example.com';

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 12);
      const adminUser = new User({
        name: 'System Admin',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin',
      });
      await adminUser.save();
      // eslint-disable-next-line no-console
      console.log('Admin user seeded successfully!');
    } else {
      // eslint-disable-next-line no-console
      console.log(`Admin user with email ${adminEmail} already exists.`);
    }

    const existingCustomer = await User.findOne({ email: customerEmail });
    if (!existingCustomer) {
      const customerHashedPassword = await bcrypt.hash('customer123', 12);
      const customerUser = new User({
        name: 'John Customer',
        email: customerEmail,
        password: customerHashedPassword,
        role: 'customer',
      });
      await customerUser.save();
      // eslint-disable-next-line no-console
      console.log('Customer user seeded successfully!');
    } else {
      // eslint-disable-next-line no-console
      console.log(`Customer user with email ${customerEmail} already exists.`);
    }

    process.exit(0);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error seeding users:', error.message);
    process.exit(1);
  }
};

seedAdmin();
