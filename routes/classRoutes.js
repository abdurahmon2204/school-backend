const express = require('express');
const router = express.Router();
const { createClass, addStudentToClass } = require('../controllers/classController');
const { protect } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

// Faqat admin sinf yarata oladi
router.post('/create', protect, checkRole(['admin']), createClass);

// Admin va O'qituvchi o'quvchi qo'sha oladi
router.post('/add-student', protect, checkRole(['admin', 'teacher']), addStudentToClass);

module.exports = router;