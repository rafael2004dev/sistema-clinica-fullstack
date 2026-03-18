const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// ROTA DE CADASTRO
// Endereço no Thunder Client: POST http://localhost:3000/api/auth/registrar
router.post('/registrar', authController.registrar);

// ROTA DE LOGIN
// Endereço no Thunder Client: POST http://localhost:3000/api/auth/login
router.post('/login', authController.login);

module.exports = router;