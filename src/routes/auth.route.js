const express = require('express');
const {
    register,
    login,
    me
} = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const allowRoles = require('../middlewares/role.middleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authMiddleware, me);
router.get('/admin-only', authMiddleware, allowRoles('admin'), (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Acces admin autorise',
        data: {
            id: req.user._id,
            role: req.user.role
        }
    });
});

module.exports = router;
