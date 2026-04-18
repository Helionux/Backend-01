const express = require('express');
const {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
} = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const allowRoles = require('../middlewares/role.middleware');
const router = express.Router();

router.get('/', authMiddleware, allowRoles('admin'), getUsers);
router.get('/:id', authMiddleware, allowRoles('admin'), getUserById);
router.post('/', authMiddleware, allowRoles('admin'), createUser);
router.put('/:id', authMiddleware, allowRoles('admin'), updateUser);
router.delete('/:id', authMiddleware, allowRoles('admin'), deleteUser);

module.exports = router;
