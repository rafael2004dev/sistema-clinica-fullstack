const User = require('../models/User'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken'); // Verifique se esta linha está aqui!

// FUNÇÃO DE REGISTRO (O que você já fez)
exports.registrar = async (req, res) => {
  try {
    const { nome, email, senha, cpf, role } = req.body;
    const usuarioExiste = await User.findOne({ email });
    if (usuarioExiste) return res.status(400).json({ mensagem: 'Email já cadastrado!' });

    const salt = await bcrypt.genSalt(10);
    const senhaCriptografada = await bcrypt.hash(senha, salt);

    const novoUsuario = new User({ nome, email, senha: senhaCriptografada, cpf, role });
    await novoUsuario.save();
    res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!' });
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao cadastrar.' });
  }
};

// FUNÇÃO DE LOGIN (Onde estava dando erro)
exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    const usuario = await User.findOne({ email });
    if (!usuario) return res.status(400).json({ mensagem: 'Usuário não encontrado!' });

    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) return res.status(400).json({ mensagem: 'Senha incorreta!' });

    // Aqui usamos o JWT_SECRET que você acabou de colocar no .env
    const token = jwt.sign(
      { id: usuario._id, role: usuario.role }, 
      process.env.JWT_SECRET, 
      { expiresIn: '1d' }
    );

    res.json({
      mensagem: 'Login realizado com sucesso!',
      token,
      usuario: { nome: usuario.nome, role: usuario.role }
    });
  } catch (erro) {
    console.log(erro); // Isso mostra o erro real no seu terminal preto
    res.status(500).json({ mensagem: 'Erro ao tentar fazer login.' });
  }
};