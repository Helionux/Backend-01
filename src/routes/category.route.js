const express = require('express');
const {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
} = require('../controllers/category.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const allowRoles = require('../middlewares/role.middleware');

const router = express.Router();

router.get('/', authMiddleware, getCategories);
router.get('/:id', authMiddleware, getCategoryById);
router.post('/', authMiddleware, allowRoles('librarian', 'admin'), createCategory);
router.put('/:id', authMiddleware, allowRoles('librarian', 'admin'), updateCategory);
router.delete('/:id', authMiddleware, allowRoles('admin'), deleteCategory);

module.exports = router;
