const Book = require('../models/Book')


exports.createBook = async (req, res) => {
    try {
        const newBook = new Book(req.body);
        const savedBook = await newBook.save();

        res.status(201).json({
            success: true,
            message: 'Livre ajoute avec succes',
            data: savedBook
        });

    } catch (error) {
        res.status(400).json({
            message: "Erreur lors de l'ajout du livre",
            error: error.message
        });
    }
};

exports.getBooks = async (req, res) => {
    try {
        const books = await Book.find().populate('category').sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: books
        });
    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la recuperation des livres',
            error: error.message
        });
    }
};

exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id).populate('category');

        if (!book) {
            return res.status(404).json({ message: 'Livre introuvable' });
        }

        res.status(200).json({
            success: true,
            data: book
        });
    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la recuperation du livre',
            error: error.message
        });
    }
};

exports.updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        }).populate('category');

        if (!book) {
            return res.status(404).json({ message: 'Livre introuvable' });
        }

        res.status(200).json({
            success: true,
            message: 'Livre mis a jour avec succes',
            data: book
        });
    } catch (error) {
        res.status(400).json({
            message: 'Erreur lors de la mise a jour du livre',
            error: error.message
        });
    }
};

exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({ message: 'Livre introuvable' });
        }

        res.status(200).json({
            success: true,
            message: 'Livre supprime avec succes'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la suppression du livre',
            error: error.message
        });
    }
};
