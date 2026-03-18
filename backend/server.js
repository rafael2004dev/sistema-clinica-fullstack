require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(cors());
app.use(express.json());

// Conectando ao Banco de Dados (MongoDB)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Conectado ao MongoDB com sucesso! 📦'))
  .catch((err) => console.error('Erro ao conectar no banco de dados:', err));

// ==========================================
// IMPORTANDO NOSSAS ROTAS
const authRoutes = require('./src/routes/authRoutes');
const appointmentRoutes = require('./src/routes/appointmentRoutes'); // Rota de Agendamentos

// Ativando as rotas no Servidor
app.use('/api/auth', authRoutes);           // Caminho para Login e Cadastro
app.use('/api/appointments', appointmentRoutes); // Caminho para Agendamentos (Protegido por Token)
// ==========================================

// Rota de teste inicial
app.get('/', (req, res) => {
  res.send('O Backend da Clínica e o Banco de Dados estão funcionando! 🚀📦');
});

// Ligando o Servidor na porta definida no .env
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ligado na porta ${PORT}`);
});