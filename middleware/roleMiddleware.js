const checkRole = (roles) => {
    return (req, res, next) => {
        // req.user authMiddleware orqali keladi
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: "Sizda bu amalni bajarish uchun ruxsat yo'q!" 
            });
        }
        next();
    };
};

module.exports = { checkRole };