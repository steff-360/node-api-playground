// Middleware de autenticacion basico con Bearer token
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'dev-secret';

function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token requerido' });
  }
  const token = header.split(' ')[1];
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Token invalido o expirado' });
  }
}

function generateToken(payload, expiresIn = '1d') {
  return jwt.sign(payload, SECRET, { expiresIn });
}

module.exports = { auth, generateToken };
