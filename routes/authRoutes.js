const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// Ro'yxatdan o'tish yo'li
router.post('/register', register);

// Kirish yo'li
router.post('/login', login);

module.exports = router;