const Appointment = require('../models/Appointment');
const axios = require('axios');

// FUNÇÃO PARA CRIAR AGENDAMENTO
exports.criarAgendamento = async (req, res) => {
  try {
    const { data, especialidade, cep } = req.body;

    // 1. Busca o endereço pelo CEP (ViaCEP)
    console.log("Buscando CEP:", cep);
    const responseCep = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
    
    if (responseCep.data.erro) {
      return res.status(400).json({ mensagem: 'CEP não encontrado!' });
    }

    const cidade = responseCep.data.localidade;
    const enderecoCompleto = `${responseCep.data.logradouro}, ${responseCep.data.bairro} - ${cidade}`;

    // 2. "PULANDO" O CLIMA TEMPORARIAMENTE (Para evitar erro 500)
    // Quando sua chave do OpenWeather ativar, a gente volta o código original aqui
    const climaDescricao = "Clima indisponível (chave em ativação)";

    // 3. Salva no banco de dados
    const novoAgendamento = new Appointment({
      pacienteId: req.user.id, // ID que vem do Token
      data,
      especialidade,
      cep,
      endereco: enderecoCompleto,
      previsaoTempo: climaDescricao
    });

    await novoAgendamento.save();
    
    res.status(201).json({ 
      mensagem: 'Agendamento realizado com sucesso! 🚀', 
      agendamento: novoAgendamento 
    });
    
  } catch (erro) {
    console.error("Erro no servidor:", erro);
    res.status(500).json({ mensagem: 'Erro interno ao tentar agendar.' });
  }
};

// FUNÇÃO PARA LISTAR AGENDAMENTOS
exports.listarAgendamentos = async (req, res) => {
  try {
    // Busca apenas as consultas do Rafael (pelo ID do Token dele)
    const agendamentos = await Appointment.find({ pacienteId: req.user.id }).sort({ data: 1 });
    res.json(agendamentos);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao buscar seus agendamentos.' });
  }
};