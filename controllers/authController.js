const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Token yaratish funksiyasi
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '30d', // Token 30 kun amal qiladi
    });
};

// @desc    Yangi foydalanuvchi ro'yxatdan o'tkazish
// @route   POST /api/auth/register
exports.register = async (req, res) => {
    try {
        const { name, email, password, role, phone } = req.body;

        // 1. Foydalanuvchi borligini tekshirish
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "Bu email allaqachon mavjud" });
        }

        // 2. Parolni shifrlash (Hashlash)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Foydalanuvchini yaratish
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'student',
            phone
        });

        if (user) {
            res.status(201).json({
                _id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user.id, user.role)
            });
        } else {
            res.status(400).json({ message: "Foydalanuvchi ma'lumotlari noto'g'ri" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Tizimga kirish (Login)
// @route   POST /api/auth/login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Email bo'yicha qidirish
        const user = await User.findOne({ email });

        // 2. Parolni tekshirish
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user.id, user.role)
            });
        } else {
            res.status(401).json({ message: "Email yoki parol noto'g'ri" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};