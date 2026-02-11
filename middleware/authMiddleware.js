const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Tokenni ajratib olish (Bearer so'zidan keyin)
            token = req.headers.authorization.split(' ')[1];

            // Tokenni tekshirish
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Foydalanuvchini topib, req.user ga biriktirish
            req.user = await User.findById(decoded.id).select('-password');

            next();
        } catch (error) {
            res.status(401).json({ message: "Notog'ri token, ruxsat yo'q" });
        }
    }

    if (!token) {
        res.status(401).json({ message: "Token yo'q, ruxsat berilmadi" });
    }
};

module.exports = { protect };