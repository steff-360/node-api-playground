// Manejador global de errores para Express
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

function errorHandler(err, req, res, next) {
  const code = err.statusCode || 500;
  const msg  = err.isOperational ? err.message : 'Error interno del servidor';
  if (process.env.NODE_ENV !== 'production') {
    console.error('[ERROR]', err.stack);
  }
  res.status(code).json({ success: false, error: msg });
}

function notFoundHandler(req, res) {
  res.status(404).json({ success: false, error: `Ruta ${req.originalUrl} no encontrada` });
}

module.exports = { AppError, errorHandler, notFoundHandler };
