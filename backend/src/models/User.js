const mongoose = require('mongoose');

// Criando o "molde" para os usuários da clínica
const userSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true // Impede dois pacientes com o mesmo email
  },
  senha: {
    type: String,
    required: true
  },
  cpf: {
    type: String,
    required: true,
    unique: true
  },
  role: {
    type: String,
    enum: ['paciente', 'admin'],
    default: 'paciente'
  }
}, { timestamps: true }); // Guarda a data do cadastro automaticamente

module.exports = mongoose.model('User', userSchema);