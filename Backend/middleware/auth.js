const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    // Extraer el token del header
    const token = req.headers.authorization?.split(' ')[1]; // Bearer <token>

    if (!token) {
      return res.status(401).json({ 
        error: 'Acceso denegado. No se proporcionó un token de autenticación.' 
      });
    }

    // Verificar el token
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = verified; // Adjuntar la información del usuario al request

    // Continuar con la siguiente función
    next();
  } catch (error) {
    return res.status(401).json({ 
      error: 'Token no válido.' 
    });
  }
};

module.exports = { auth };