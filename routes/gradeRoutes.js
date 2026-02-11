const express = require('express');
const router = express.Router();
const { addGrade, getMyGrades } = require('../controllers/gradeController');
const { protect } = require('../middleware/authMiddleware');

// Baho qo'yish (faqat tizimga kirganlar uchun)
router.post('/', protect, addGrade);

// O'z baholarini ko'rish
router.get('/mygrades', protect, getMyGrades);

module.exports = router;