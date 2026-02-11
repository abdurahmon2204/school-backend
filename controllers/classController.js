const Class = require('../models/Class');
const User = require('../models/User');

// Yangi sinf yaratish (Faqat Admin uchun)
exports.createClass = async (req, res) => {
    try {
        const { name, teacherId } = req.body;
        const newClass = await Class.create({ name, teacher: teacherId });
        res.status(201).json(newClass);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Sinfga o'quvchi qo'shish
exports.addStudentToClass = async (req, res) => {
    try {
        const { classId, studentId } = req.body;
        const updatedClass = await Class.findByIdAndUpdate(
            classId,
            { $addToSet: { students: studentId } }, // Takrorlanmas qilib qo'shish
            { new: true }
        );
        res.json(updatedClass);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};