// Logger de requests HTTP con duracion y codigo de respuesta
function requestLogger(req, res, next) {
  const start  = Date.now();
  const { method, originalUrl, ip } = req;
  res.on('finish', () => {
    const duration = Date.now() - start;
    const { statusCode } = res;
    const color = statusCode >= 500 ? '\x1b[31m' : statusCode >= 400 ? '\x1b[33m' : '\x1b[32m';
    const reset = '\x1b[0m';
    const ts    = new Date().toISOString();
    console.log(`${ts} ${color}${statusCode}${reset} ${method} ${originalUrl} - ${duration}ms [${ip}]`);
  });
  next();
}
module.exports = requestLogger;
