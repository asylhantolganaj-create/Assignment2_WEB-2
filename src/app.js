const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const moviesRoutes = require('./routes/movies.routes');

const app = express();


app.use(requestId);

app.use(logger);

app.use(express.json());


app.get('/', (req, res) => {
  res.status(200).json({
    name: 'Movies API',
    version: '1.0.0',
    endpoints: {
      getAll: 'GET /api/movies',
      getById: 'GET /api/movies/:id',
      create: 'POST /api/movies',
      replace: 'PUT /api/movies/:id',
      patch: 'PATCH /api/movies/:id',
      remove: 'DELETE /api/movies/:id'
    }
  });
});


app.use('/api/movies', moviesRoutes);


app.use(notFound);

app.use(errorHandler);

module.exports = app;