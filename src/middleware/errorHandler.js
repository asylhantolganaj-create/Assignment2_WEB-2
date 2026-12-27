module.exports = function errorHandler(err, req, res, next) {
  // Invalid JSON body (thrown by express.json())
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { status: 400, message: 'Invalid JSON in request body' }
    });
  }

  console.error('Unhandled error:', err.stack || err);

  const requestId = req.id || null;
  res.status(500).json({
    error: {
      status: 500,
      message: 'Internal server error',
      requestId
    }
  });
};