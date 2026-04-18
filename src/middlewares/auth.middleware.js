const User = require('../models/user');
const { verifyToken } = require('../utils/auth');

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: "Token d'authentification manquant"
            });
        }

        const token = authHeader.split(' ')[1];
        const decoded = verifyToken(token);

        const user = await User.findById(decoded.sub);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Utilisateur du token introuvable'
            });
        }

        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({
            success: false,
            message: 'Acces non autorise',
            error: error.message
        });
    }
};

module.exports = authMiddleware;
