const bcrypt = require('bcrypt');
const userRepository = require('../repositories/UserRepository');

class AuthService {
  async registerUser(userData) {
    const { name, email, password } = userData;

    // Check if email already exists
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      const error = new Error('Email is already registered');
      error.code = 'DUPLICATE_EMAIL';
      throw error;
    }

    // Hash the password with 12 salt rounds
    const passwordHash = await bcrypt.hash(password, 12);

    // Save user with hashed password
    const user = await userRepository.create({
      name,
      email,
      password: passwordHash
    });

    // Return user details without password
    const userJson = user.toJSON();
    delete userJson.password;
    return userJson;
  }
}

module.exports = new AuthService();
