const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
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
      password: passwordHash,
    });

    return this._serializeUser(user);
  }

  async loginUser(email, password) {
    // Find user by email
    const user = await userRepository.findByEmail(email);
    if (!user) {
      const error = new Error('Invalid email or password');
      error.code = 'UNAUTHENTICATED';
      throw error;
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      const error = new Error('Invalid email or password');
      error.code = 'UNAUTHENTICATED';
      throw error;
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: process.env.JWT_EXPIRY || '1h' }
    );

    const userJson = this._serializeUser(user);

    return { token, user: userJson };
  }

  async getUserProfile(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      const error = new Error('User not found');
      error.code = 'NOT_FOUND';
      throw error;
    }
    return this._serializeUser(user);
  }

  /**
   * Helper function to serialize user objects and omit passwords.
   * @private
   */
  _serializeUser(user) {
    const userJson = user.toJSON();
    delete userJson.password;
    return userJson;
  }
}

module.exports = new AuthService();
