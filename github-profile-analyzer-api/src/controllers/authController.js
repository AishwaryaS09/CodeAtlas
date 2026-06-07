const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');
const generateToken = require('../utils/generateToken');
const { success, error } = require('../utils/responseHandler');

const authController = {
  async register(req, res, next) {
    try {
      const { name, email, password, role } = req.body;

      const existingUser = await userModel.findByEmail(email);
      if (existingUser) {
        return error(res, 'User with this email already exists', 400);
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const userId = await userModel.create({
        name,
        email,
        password: hashedPassword,
        role: role || 'viewer'
      });

      const user = await userModel.findById(userId);
      const token = generateToken(user);

      return success(res, {
        user,
        token
      }, 'User registered successfully', 201);
    } catch (err) {
      next(err);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      const user = await userModel.findByEmail(email);
      if (!user) {
        return error(res, 'Invalid email or password', 401);
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return error(res, 'Invalid email or password', 401);
      }

      const token = generateToken(user);
      const userData = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      };

      return success(res, {
        user: userData,
        token
      }, 'Login successful');
    } catch (err) {
      next(err);
    }
  },

  async getMe(req, res, next) {
    try {
      const user = await userModel.findById(req.user.id);
      if (!user) {
        return error(res, 'User not found', 404);
      }
      return success(res, user);
    } catch (err) {
      next(err);
    }
  }
};

module.exports = authController;
