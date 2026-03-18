const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  pacienteId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Conecta com a ficha do usuário
    required: true
  },
  data: {
    type: Date,
    required: true
  },
  especialidade: {
    type: String,
    required: true
  },
  cep: {
    type: String,
    required: true
  },
  endereco: String, // Vamos preencher automático com a API de CEP
  previsaoTempo: String // Vamos preencher automático com a API de Clima
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);