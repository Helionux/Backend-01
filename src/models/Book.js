const mongoose = require('mongoose')


const bookSchema = mongoose.Schema({
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    isbn: { type: String, required: true, unique: true, trim: true },
    publishedYear: { type: Number },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    },
    totalCopies: { type: Number, required: true, min: 1, default: 1 },
    availableCopies: { type: Number, required: true, min: 0, default: 1 }
}, {
    timestamps: true
});

module.exports = mongoose.model('Book', bookSchema)
