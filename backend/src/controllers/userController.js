const userModel = require('../models/userModel');
const { success, error } = require('../utils/responseHandler');

const userController = {
  async getAll(req, res, next) {
    try {
      const users = await userModel.findAll();
      return success(res, users);
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const user = await userModel.findById(req.params.id);
      if (!user) {
        return error(res, 'User not found', 404);
      }
      return success(res, user);
    } catch (err) {
      next(err);
    }
  },

  async updateRole(req, res, next) {
    try {
      const { role } = req.body;
      const user = await userModel.findById(req.params.id);
      if (!user) {
        return error(res, 'User not found', 404);
      }

      await userModel.updateRole(req.params.id, role);
      const updated = await userModel.findById(req.params.id);
      return success(res, updated, 'User role updated successfully');
    } catch (err) {
      next(err);
    }
  },

  async delete(req, res, next) {
    try {
      const user = await userModel.findById(req.params.id);
      if (!user) {
        return error(res, 'User not found', 404);
      }

      if (user.id === req.user.id) {
        return error(res, 'You cannot delete your own account', 400);
      }

      await userModel.delete(req.params.id);
      return success(res, null, 'User deleted successfully');
    } catch (err) {
      next(err);
    }
  }
};

module.exports = userController;
