module.exports = function logger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    const id = req.id ? req.id.slice(0, 8) : '--------';
    console.log(`[${new Date().toISOString()}] ${id} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });
  next();
};