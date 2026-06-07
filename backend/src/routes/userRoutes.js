const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.get('/', authMiddleware, roleMiddleware('admin'), userController.getAll);
router.get('/:id', authMiddleware, roleMiddleware('admin'), userController.getById);
router.put('/:id/role', authMiddleware, roleMiddleware('admin'), userController.updateRole);
router.delete('/:id', authMiddleware, roleMiddleware('admin'), userController.delete);

module.exports = router;
