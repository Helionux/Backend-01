const User = require('../models/user');
const {
    hashPassword,
    sanitizeUser
} = require('../utils/auth');


const getUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: users.map(sanitizeUser)
        });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la recuperation des utilisateurs', error: error.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'Utilisateur introuvable' });
        }
        res.status(200).json({
            success: true,
            data: sanitizeUser(user)
        });
    } catch (error) {
        res.status(500).json({ message: 'Erreur...', error: error.message });
    }
};


const createUser = async (req, res) => {
    try {
        const payload = { ...req.body };

        if (payload.role && !['reader', 'librarian', 'admin'].includes(payload.role)) {
            return res.status(400).json({
                success: false,
                message: 'Role invalide'
            });
        }

        if (payload.password) {
            payload.password = hashPassword(payload.password);
        }

        const user = await User.create(payload);
        res.status(201).json({
            success: true,
            message: 'Utilisateur cree avec succes',
            data: sanitizeUser(user)
        });
    } catch (error) {
        res.status(400).json({ message: 'Erreur lors de la creation du user', error: error.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const payload = { ...req.body };

        if (payload.role && !['reader', 'librarian', 'admin'].includes(payload.role)) {
            return res.status(400).json({
                success: false,
                message: 'Role invalide'
            });
        }

        if (payload.password) {
            payload.password = hashPassword(payload.password);
        }

        const user = await User.findByIdAndUpdate(req.params.id, payload, {
            new: true,
            runValidators: true
        });

        if (!user) {
            return res.status(404).json({ message: 'Utilisateur introuvable' });
        }

        res.status(200).json({
            success: true,
            message: 'Utilisateur mis a jour',
            data: sanitizeUser(user)
        });
    } catch (error) {
        res.status(400).json({ message: "Erreur lors de la mise a jour de l'utilisateur", error: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'Utilisateur introuvable' });
        }

        res.status(200).json({
            success: true,
            message: 'Utilisateur supprime avec succes'
        });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la suppression de l'utilisateur", error: error.message });
    }
};

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser };
