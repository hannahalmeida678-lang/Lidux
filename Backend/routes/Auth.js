const jwt = require('jsonwebtoken');

// Barra quem não está logado
module.exports = function (req, res, next) {
  const cabecalho = req.headers.authorization || '';
  const token = cabecalho.startsWith('Bearer ') ? cabecalho.slice(7) : null;

  if (!token) {
    return res.status(401).json({ erro: 'Faça login para continuar' });
  }
  try {
    req.usuarioId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch (erro) {
    res.status(401).json({ erro: 'Sessão inválida ou expirada' });
  }
};