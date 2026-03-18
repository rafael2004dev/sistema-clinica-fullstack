const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // 1. Pega o token que vem no cabeçalho da requisição
  const token = req.header('x-auth-token');

  // 2. Se não tiver token, barra a entrada
  if (!token) {
    return res.status(401).json({ mensagem: 'Acesso negado. Faça login primeiro!' });
  }

  try {
    // 3. Verifica se o token é verdadeiro usando o seu segredo do .env
    const decodificado = jwt.verify(token, process.env.JWT_SECRET);
    
    // 4. Coloca os dados do usuário dentro da requisição (o tal req.user.id)
    req.user = decodificado;
    
    // 5. Manda seguir para a próxima função (o Controller)
    next();
  } catch (erro) {
    res.status(400).json({ mensagem: 'Token inválido!' });
  }
};