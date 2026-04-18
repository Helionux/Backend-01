const express = require('express');
const router = express.Router();
const bookController = require('../controllers/book.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const allowRoles = require('../middlewares/role.middleware');

router.get('/', authMiddleware, bookController.getBooks);
router.get('/:id', authMiddleware, bookController.getBookById);
router.post('/', authMiddleware, allowRoles('librarian', 'admin'), bookController.createBook);
router.put('/:id', authMiddleware, allowRoles('librarian', 'admin'), bookController.updateBook);
router.delete('/:id', authMiddleware, allowRoles('admin'), bookController.deleteBook);

module.exports = router;
