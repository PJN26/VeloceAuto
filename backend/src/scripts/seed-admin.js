const mongoose = require('mongoose');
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
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      // eslint-disable-next-line no-console
      console.log(`Admin user with email ${adminEmail} already exists.`);
      process.exit(0);
    }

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
    // eslint-disable-next-line no-console
    console.log(`Email: ${adminEmail}`);
    // eslint-disable-next-line no-console
    console.log('Password: admin123');
    process.exit(0);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error seeding admin user:', error.message);
    process.exit(1);
  }
};

seedAdmin();
