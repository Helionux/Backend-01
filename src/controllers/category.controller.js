const Category = require('../models/Category');

const getCategories = async (req, res) => {
    try {
        const categories = await Category.find().sort({ name: 1 });
        res.status(200).json({
            success: true,
            data: categories
        });
    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la recuperation des categories',
            error: error.message
        });
    }
};

const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            return res.status(404).json({ message: 'Categorie introuvable' });
        }

        res.status(200).json({
            success: true,
            data: category
        });
    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la recuperation de la categorie',
            error: error.message
        });
    }
};

const createCategory = async (req, res) => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json({
            success: true,
            message: 'Categorie creee avec succes',
            data: category
        });
    } catch (error) {
        res.status(400).json({
            message: 'Erreur lors de la creation de la categorie',
            error: error.message
        });
    }
};

const updateCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!category) {
            return res.status(404).json({ message: 'Categorie introuvable' });
        }

        res.status(200).json({
            success: true,
            message: 'Categorie mise a jour',
            data: category
        });
    } catch (error) {
        res.status(400).json({
            message: 'Erreur lors de la mise a jour de la categorie',
            error: error.message
        });
    }
};

const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);

        if (!category) {
            return res.status(404).json({ message: 'Categorie introuvable' });
        }

        res.status(200).json({
            success: true,
            message: 'Categorie supprimee avec succes'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la suppression de la categorie',
            error: error.message
        });
    }
};

module.exports = {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
