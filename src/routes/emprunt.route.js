const express = require('express');
const {
    getEmprunts,
    createEmprunt,
    returnEmprunt
} = require('../controllers/emprunt.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const allowRoles = require('../middlewares/role.middleware');

const router = express.Router();

router.get('/', authMiddleware, allowRoles('librarian', 'admin'), getEmprunts);
router.post('/', authMiddleware, allowRoles('librarian', 'admin'), createEmprunt);
router.put('/:id/return', authMiddleware, allowRoles('librarian', 'admin'), returnEmprunt);

module.exports = router;
