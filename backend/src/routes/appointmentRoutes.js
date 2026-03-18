const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const auth = require('../middlewares/authMiddleware');

// Rota para CRIAR um agendamento (POST)
router.post('/', auth, appointmentController.criarAgendamento);

// Rota para LISTAR os agendamentos do usuário logado (GET)
router.get('/', auth, appointmentController.listarAgendamentos);

module.exports = router;