const Grade = require('../models/Grade');
const User = require('../models/User');

// @desc    Yangi baho qo'yish
// @route   POST /api/grades
exports.addGrade = async (req, res) => {
    try {
        const { studentId, subject, score } = req.body;

        // O'qituvchi ekanligini tekshirish (keyinchalik middleware bilan qilinadi)
        // Hozircha oddiy saqlash:
        
        const grade = await Grade.create({
            student: studentId,
            teacher: req.user.id, // Tizimga kirgan o'qituvchi IDsi
            subject,
            score
        });

        res.status(201).json(grade);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    O'quvchining o'z baholarini olishi
// @route   GET /api/grades/mygrades
exports.getMyGrades = async (req, res) => {
    try {
        const grades = await Grade.find({ student: req.user.id })
            .populate('teacher', 'name') // O'qituvchi ismini ko'rsatish
            .sort({ date: -1 }); // Eng yangi baholar tepadaroq chiqadi

        res.json(grades);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};