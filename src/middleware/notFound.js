module.exports = function notFound(req, res) {
  res.status(404).json({
    error: { status: 404, message: `Not found: ${req.method} ${req.originalUrl}` }
  });
};