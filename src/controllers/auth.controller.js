const User = require('../models/user');
const {
    hashPassword,
    comparePassword,
    signToken,
    sanitizeUser
} = require('../utils/auth');

const register = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            password,
            phone
        } = req.body;

        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'firstName, lastName, email et password sont requis'
            });
        }

        if (req.body.role && req.body.role !== 'reader') {
            return res.status(403).json({
                success: false,
                message: "L'inscription publique cree uniquement des comptes reader"
            });
        }

        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Un utilisateur avec cet email existe deja'
            });
        }

        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashPassword(password),
            phone,
            role: 'reader'
        });

        const token = signToken(user);

        res.status(201).json({
            success: true,
            message: 'Inscription reussie',
            token,
            data: sanitizeUser(user)
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Erreur lors de l'inscription",
            error: error.message
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'email et password sont requis'
            });
        }

        const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

        if (!user || !comparePassword(password, user.password)) {
            return res.status(401).json({
                success: false,
                message: 'Email ou mot de passe incorrect'
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: 'Ce compte est desactive'
            });
        }

        const token = signToken(user);

        res.status(200).json({
            success: true,
            message: 'Connexion reussie',
            token,
            data: sanitizeUser(user)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la connexion',
            error: error.message
        });
    }
};

const me = async (req, res) => {
    res.status(200).json({
        success: true,
        data: sanitizeUser(req.user)
    });
};

module.exports = {
    register,
    login,
    me
};
