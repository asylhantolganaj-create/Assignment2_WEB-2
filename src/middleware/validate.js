const moviesModel = require('../models/movies.model');

module.exports = function validate(partial = false) {
  return (req, res, next) => {
    const errors = moviesModel.validate(req.body || {}, { partial });
    if (errors.length > 0) {
      return res.status(400).json({
        error: { status: 400, message: 'Validation failed', details: errors }
      });
    }
    next();
  };
};