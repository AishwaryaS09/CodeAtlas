const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const validateMiddleware = require('../middleware/validateMiddleware');
const { registerValidator, loginValidator } = require('../validators/authValidator');

router.post('/register', registerValidator, validateMiddleware, authController.register);
router.post('/login', loginValidator, validateMiddleware, authController.login);
router.get('/me', authMiddleware, authController.getMe);

module.exports = router;
