const express = require('express');
const { register, login, verifyToken } = require('../controllers/authController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Rutas públicas (sin autenticación)
router.post('/register', register);
router.post('/login', login);

// Rutas protegidas
router.get('/verify', auth, verifyToken);

module.exports = router;
