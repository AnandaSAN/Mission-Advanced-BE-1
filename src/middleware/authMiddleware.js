const jwt = require('jsonwebtoken');

const SECRET_KEY = "educourse_secret_key_2026";

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      status: 'error',
      message: 'Autentikasi gagal: Token tidak ditemukan'
    });
  }

  const token = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7)
    : authHeader;

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded; 
    next();             
  } catch (err) {
    return res.status(401).json({
      status: 'error',
      message: 'Autentikasi gagal: Token tidak valid atau kadaluarsa'
    });
  }
};

module.exports = { verifyToken, SECRET_KEY };