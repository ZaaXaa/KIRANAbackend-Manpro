const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateRequest } = require('../middlewares/validateRequest');
const { registerSchema, loginSchema } = require('../validators/authValidator');
const { authenticate } = require('../middlewares/authMiddleware');

router.post('/register', validateRequest(registerSchema), authController.register);
router.post('/login', validateRequest(loginSchema), authController.login);
router.get('/me', authenticate, authController.getProfile);

module.exports = router;