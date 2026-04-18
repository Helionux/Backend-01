const Emprunt = require('../models/emprunt');
const User = require('../models/user');
const Book = require('../models/Book');

const getEmprunts = async (req, res) => {
    try {
        const emprunts = await Emprunt.find()
            .populate('user')
            .populate({
                path: 'book',
                populate: { path: 'category' }
            })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: emprunts
        });
    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la recuperation des emprunts',
            error: error.message
        });
    }
};

const createEmprunt = async (req, res) => {
    try {
        const { user, book, dueDate } = req.body;

        const existingUser = await User.findById(user);
        if (!existingUser) {
            return res.status(404).json({ message: 'Utilisateur introuvable' });
        }

        const existingBook = await Book.findById(book);
        if (!existingBook) {
            return res.status(404).json({ message: 'Livre introuvable' });
        }

        if (existingBook.availableCopies < 1) {
            return res.status(400).json({ message: 'Aucun exemplaire disponible pour ce livre' });
        }

        const newEmprunt = await Emprunt.create({
            user,
            book,
            dueDate
        });

        existingBook.availableCopies -= 1;
        await existingBook.save();

        const populatedEmprunt = await Emprunt.findById(newEmprunt._id)
            .populate('user')
            .populate({
                path: 'book',
                populate: { path: 'category' }
            });

        res.status(201).json({
            success: true,
            message: 'Emprunt cree avec succes',
            data: populatedEmprunt
        });
    } catch (error) {
        res.status(400).json({
            message: "Erreur lors de la creation de l'emprunt",
            error: error.message
        });
    }
};

const returnEmprunt = async (req, res) => {
    try {
        const existingEmprunt = await Emprunt.findById(req.params.id);

        if (!existingEmprunt) {
            return res.status(404).json({ message: 'Emprunt introuvable' });
        }

        if (existingEmprunt.status === 'returned') {
            return res.status(400).json({ message: 'Ce livre a deja ete retourne' });
        }

        existingEmprunt.status = 'returned';
        existingEmprunt.returnedAt = new Date();
        await existingEmprunt.save();

        const book = await Book.findById(existingEmprunt.book);
        if (book) {
            book.availableCopies += 1;
            await book.save();
        }

        const populatedEmprunt = await Emprunt.findById(existingEmprunt._id)
            .populate('user')
            .populate({
                path: 'book',
                populate: { path: 'category' }
            });

        res.status(200).json({
            success: true,
            message: 'Livre retourne avec succes',
            data: populatedEmprunt
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors du retour de l'emprunt",
            error: error.message
        });
    }
};

module.exports = {
    getEmprunts,
    createEmprunt,
    returnEmprunt
};
